/* =============================================================
   Local lesson data — used as a development fallback when the
   back-end server is not reachable. When the Express server
   is deployed, the app will fetch lessons from the API instead.
   ============================================================= */

const LOCAL_LESSONS = [
  { id: 1,  topic: 'Mathematics',         location: 'Hendon',        price: 100, space: 5, icon: 'fas fa-calculator',  teacherName: 'Mark Jones' },
  { id: 2,  topic: 'Computer Science',    location: 'Colindale',     price: 120, space: 5, icon: 'fas fa-laptop-code', teacherName: 'Mark Jones' },
  { id: 3,  topic: 'Physics',             location: 'Brent Cross',   price: 110, space: 5, icon: 'fas fa-atom',        teacherName: 'Mark Jones' },
  { id: 4,  topic: 'Chemistry',           location: 'Golders Green', price: 115, space: 5, icon: 'fas fa-flask',       teacherName: 'Sarah Smith' },
  { id: 5,  topic: 'Biology',             location: 'Hendon',        price: 95,  space: 5, icon: 'fas fa-dna',         teacherName: 'Sarah Smith' },
  { id: 6,  topic: 'English Literature',  location: 'Colindale',     price: 90,  space: 5, icon: 'fas fa-book',        teacherName: 'Sarah Smith' },
  { id: 7,  topic: 'History',             location: 'Brent Cross',   price: 85,  space: 5, icon: 'fas fa-landmark',    teacherName: 'David Brown' },
  { id: 8,  topic: 'Geography',           location: 'Golders Green', price: 80,  space: 5, icon: 'fas fa-globe',       teacherName: 'David Brown' },
  { id: 9,  topic: 'Art',                 location: 'Hendon',        price: 75,  space: 5, icon: 'fas fa-palette',     teacherName: 'David Brown' },
  { id: 10, topic: 'Music',               location: 'Colindale',     price: 105, space: 5, icon: 'fas fa-music',       teacherName: 'Emma Wilson' },
  { id: 11, topic: 'Physical Education',  location: 'Brent Cross',   price: 70,  space: 5, icon: 'fas fa-running',     teacherName: 'Emma Wilson' },
  { id: 12, topic: 'French',              location: 'Golders Green', price: 88,  space: 5, icon: 'fas fa-language',    teacherName: 'Emma Wilson' }
];