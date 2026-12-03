const { createApp } = Vue;

createApp({
  data() {
    return {
      // Core state
      lessons: [],
      cart: [],
      showCart: false,
      sortBy: 'topic',
      sortOrder: 'asc',
      loading: true,

      // Checkout form state
      name: '',
      phone: '',
      orderMessage: '',
      orderSuccess: false,

      // Search and filtering state
      searchTerm: '',
      teachers: [],
      selectedTeacherId: '',

      // Enrolment tracking state
      enrolment: {},
      showEnrolment: {}
    };
  },

  computed: {
    // Calculates remaining spaces by subtracting cart quantities from the database values.
    displayLessons() {
      const cartCounts = {};
      this.cart.forEach(item => {
        cartCounts[item.originalId] = (cartCounts[item.originalId] || 0) + 1;
      });

      return this.lessons.map(lesson => ({
        ...lesson,
        space: Math.max(0, lesson.space - (cartCounts[lesson.id] || 0))
      }));
    },

    // Sorts the displayed lessons based on the selected attribute and direction.
    sortedLessons() {
      const lessons = [...this.displayLessons];
      const attr = this.sortBy;
      const dir = this.sortOrder === 'asc' ? 1 : -1;

      return lessons.sort((a, b) => {
        let valA = a[attr];
        let valB = b[attr];

        if (typeof valA === 'string') {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }
        if (valA < valB) return -1 * dir;
        if (valA > valB) return 1 * dir;
        return 0;
      });
    },

    // Calculates the total cost of all items in the cart.
    cartTotal() {
      return this.cart.reduce((sum, item) => sum + item.price, 0);
    },

    // Validates that the name contains only letters and spaces.
    nameIsValid() {
      return /^[A-Za-z\s]+$/.test(this.name);
    },

    // Validates that the phone number contains only digits and is at least 10 characters long.
    phoneIsValid() {
      return /^[0-9]{10,}$/.test(this.phone);
    },

    // Generates specific validation error messages based on the phone input.
    phoneError() {
      if (!this.phone) return '';
      if (!/^[0-9]+$/.test(this.phone)) {
        return 'Phone must contain numbers only.';
      }
      if (this.phone.length < 10) {
        return 'Phone must contain at least 10 digits.';
      }
      return '';
    },

    // Determines if the checkout form is ready for submission.
    isCheckoutValid() {
      return this.nameIsValid && this.phoneIsValid;
    }
  },

  methods: {
    // Fetches lessons from the API. Falls back to local data if the server is unreachable.
    loadLessons() {
      this.loading = true;
      getLessons()
        .then(data => {
          this.lessons = data;
          this.loading = false;
        })
        .catch(err => {
          console.warn('Back-end unavailable. Loading local fallback data.', err);
          this.lessons = LOCAL_LESSONS.map(l => ({ ...l }));
          this.loading = false;
        });
    },

    // Executes a search via the API, or filters local data if the API fails.
    performSearch() {
      const term = this.searchTerm.trim();
      if (!term) { this.clearSearch(); return; }

      this.selectedTeacherId = '';
      this.loading = true;

      searchLessons(term)
        .then(data => {
          this.lessons = data;
          this.loading = false;
        })
        .catch(err => {
          console.warn('Back-end search unavailable. Filtering local data.', err);
          const t = term.toLowerCase();
          this.lessons = LOCAL_LESSONS.filter(l =>
            l.topic.toLowerCase().includes(t) ||
            l.location.toLowerCase().includes(t) ||
            String(l.price).includes(t) ||
            String(l.space).includes(t)
          );
          this.loading = false;
        });
    },

    // Resets the search term and reloads all lessons.
    clearSearch() {
      this.searchTerm = '';
      this.loadLessons();
    },

    // Fetches the list of teachers for the dropdown filter.
    loadTeachers() {
      getTeachers()
        .then(data => { this.teachers = data; })
        .catch(err => console.warn('Failed to load teachers list.', err));
    },

    // Reloads lessons when the selected teacher changes.
    onTeacherChange() {
      if (!this.selectedTeacherId) {
        this.loadLessons();
        return;
      }
      this.searchTerm = '';
      this.loading = true;

      getTeacherLessons(this.selectedTeacherId)
        .then(data => {
          this.lessons = data;
          this.loading = false;
        })
        .catch(err => {
          console.error('Failed to filter lessons by teacher.', err);
          this.lessons = [];
          this.loading = false;
        });
    },

    // Toggles the visibility of the enrolment count and fetches it if not already loaded.
    toggleEnrolment(lessonId) {
      if (this.showEnrolment[lessonId]) {
        this.showEnrolment[lessonId] = false;
        return;
      }
      this.showEnrolment[lessonId] = true;
      getEnrolment(lessonId)
        .then(data => { this.enrolment[lessonId] = data.enrolment; })
        .catch(err => {
          console.warn(`Failed to fetch enrolment data for lesson ${lessonId}.`, err);
          this.enrolment[lessonId] = 'N/A';
        });
    },

    /**
     * Adds a selected lesson to the cart.
     * @param {Object} lesson - The lesson object to add.
     */
    addToCart(lesson) {
      this.orderMessage = '';
      if (lesson.space > 0) {
        const alreadyInCart = this.cart.filter(i => i.originalId === lesson.id).length;
        const rawSpace = lesson.space + alreadyInCart;

        this.cart.push({
          originalId: lesson.id,
          topic:      lesson.topic,
          location:   lesson.location,
          price:      lesson.price,
          icon:       lesson.icon,
          teacherName: lesson.teacherName,
          spaceAtAdd: rawSpace
        });
      }
    },

    // Removes an item from the cart based on its index.
    removeFromCart(index) {
      this.cart.splice(index, 1);
    },

    // Toggles between the lesson view and the cart view.
    toggleCart() {
      this.showCart = !this.showCart;
    },

    /**
     * Processes the checkout, saves the order, and updates the available lesson spaces.
     */
    checkout() {
      // Group cart items by lessonId and count quantities
      const lessonMap = {};
      this.cart.forEach(item => {
        lessonMap[item.originalId] = (lessonMap[item.originalId] || 0) + 1;
      });

      const lessons   = Object.entries(lessonMap).map(([lessonId, quantity]) => ({
        lessonId, quantity
      }));
      const lessonIds = Object.keys(lessonMap);
      const spaces    = this.cart.length;

      const order = {
        name:      this.name,
        phone:     this.phone,
        lessonIds,
        spaces,
        lessons
      };

      // Store original space values before clearing the cart
      const spaceSnapshots = {};
      this.cart.forEach(item => {
        if (!(item.originalId in spaceSnapshots)) {
          spaceSnapshots[item.originalId] = item.spaceAtAdd;
        }
      });

      saveOrder(order)
        .then(() => Promise.all(
          lessonIds.map(id => {
            const raw = spaceSnapshots[id];
            const qty = lessonMap[id];
            return updateLessonSpace(id, Math.max(0, raw - qty));
          })
        ))
        .then(() => {
          this.orderSuccess = true;
          this.orderMessage = `Order submitted successfully! Thank you, ${this.name}.`;

          // Reset UI state
          this.cart              = [];
          this.name              = '';
          this.phone             = '';
          this.showCart          = false;
          this.selectedTeacherId = '';
          this.searchTerm        = '';

          // Refetch lessons to display updated spaces
          this.loadLessons();
        })
        .catch(err => {
          console.error('Checkout process failed.', err);
          this.orderSuccess = false;
          this.orderMessage = 'There was a problem submitting your order. Please try again.';
        });
    }
  },

  mounted() {
    this.loadLessons();
    this.loadTeachers();
  }

}).mount('#app');