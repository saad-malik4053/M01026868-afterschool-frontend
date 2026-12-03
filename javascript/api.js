// API module for communicating with the Express backend using fetch and Promises.

const API_BASE_URL = 'https://m01026868-afterschool.onrender.com';

/**
 * Retrieves all available lessons.
 * @returns {Promise<Array>} Array of lesson objects.
 */
function getLessons() {
  return fetch(`${API_BASE_URL}/lessons`)
    .then(response => {
      if (!response.ok) {
        throw new Error(`GET /lessons failed: ${response.status}`);
      }
      return response.json();
    });
}

/**
 * Submits a new order to the backend.
 * @param {Object} order - The order payload containing user details and cart items.
 * @returns {Promise<Object>} The created order response.
 */
function saveOrder(order) {
  return fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order)
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`POST /orders failed: ${response.status}`);
      }
      return response.json();
    });
}

/**
 * Updates the available spaces for a specific lesson.
 * @param {string} id - The MongoDB ID of the lesson.
 * @param {number} newSpace - The new number of available spaces.
 * @returns {Promise<Object>} The updated lesson object.
 */
function updateLessonSpace(id, newSpace) {
  return fetch(`${API_BASE_URL}/lessons/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ space: newSpace })
  })
    .then(response => {
      if (!response.ok) {
        throw new Error(`PUT /lessons/${id} failed: ${response.status}`);
      }
      return response.json();
    });
}

/**
 * Searches for lessons across all attributes.
 * @param {string} term - The search query.
 * @returns {Promise<Array>} Array of matching lesson objects.
 */
function searchLessons(term) {
  return fetch(`${API_BASE_URL}/lessons/search?q=${encodeURIComponent(term)}`)
    .then(response => {
      if (!response.ok) throw new Error(`GET /lessons/search failed: ${response.status}`);
      return response.json();
    });
}

/**
 * Retrieves the list of all teachers.
 * @returns {Promise<Array>} Array of teacher objects.
 */
function getTeachers() {
  return fetch(`${API_BASE_URL}/teachers`)
    .then(response => {
      if (!response.ok) throw new Error(`GET /teachers failed: ${response.status}`);
      return response.json();
    });
}

/**
 * Retrieves lessons taught by a specific teacher.
 * @param {string} teacherId - The MongoDB ID of the teacher.
 * @returns {Promise<Array>} Array of lesson objects.
 */
function getTeacherLessons(teacherId) {
  return fetch(`${API_BASE_URL}/teachers/${teacherId}/lessons`)
    .then(response => {
      if (!response.ok) throw new Error(`GET /teachers/${teacherId}/lessons failed: ${response.status}`);
      return response.json();
    });
}

/**
 * Retrieves the enrolment count for a specific lesson.
 * @param {string} lessonId - The MongoDB ID of the lesson.
 * @returns {Promise<Object>} Object containing the lesson ID and enrolment total.
 */
function getEnrolment(lessonId) {
  return fetch(`${API_BASE_URL}/enrolment/${lessonId}`)
    .then(response => {
      if (!response.ok) throw new Error(`GET /enrolment/${lessonId} failed: ${response.status}`);
      return response.json();
    });
}