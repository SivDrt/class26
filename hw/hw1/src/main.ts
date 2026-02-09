// ==========================================
// חלק 1: ניהול ספרים
// ==========================================

// 1. יצירת Enum לז'אנרים
enum Genre {
  Fiction = "Fiction",
  NonFiction = "NonFiction",
  Biography = "Biography",
  ScienceFiction = "Science Fiction",
  Fantasy = "Fantasy"
}

// 2. הגדרת Type של ספר
type Book = {
  title: string;
  author: string;
  publishedDate: string;
  available: boolean;
  genre: Genre;
};

// 3. הוספת ספר למערך
function addBook(books: Book[], newBook: Book): Book[] {
  return [...books, newBook];
}

// 4. חיפוש ספרים לפי ז'אנר
function searchByGenre(books: Book[], genre: Genre): Book[] {
  return books.filter(book => book.genre === genre);
}

// 5. עדכון זמינות של ספר
function updateAvailability(books: Book[], title: string, available: boolean): void {
  // חיפוש הספר במערך
  const book = books.find(b => b.title === title);
  
  if (book) {
    book.available = available;
    console.log(`Updated "${title}" availability to: ${available}`);
  } else {
    console.log(`Error: Book "${title}" not found.`);
  }
}

// ==========================================
// חלק 2: ניהול פרופיל משתמש
// ==========================================

// 1. ממשק בסיסי למשתמש
interface BaseUser {
  id: string;
  username: string;
  email: string;
}

// 2. הרחבת הממשק למשתמש אורח
interface GuestUser extends BaseUser {
  guestSessionId: string;
}

// 3. הרחבת הממשק למשתמש רשום
interface RegisteredUser extends BaseUser {
  profile: string;
  lastLogin: Date;
}

// 4. הגדרת טיפוס User שיכול להיות אחד משניהם (Union Type)
type User = GuestUser | RegisteredUser;

// 5. פונקציה להצגת פרטי משתמש
function displayUserInfo(user: User): void {
  // בדיקה האם המאפיין guestSessionId קיים במשתמש (Type Guard)
  if ('guestSessionId' in user) {
    console.log(`Guest User Session ID: ${user.guestSessionId}`);
  } else {
    // אם זה לא אורח, TypeScript מבין לבד שזה חייב להיות RegisteredUser
    console.log(`Registered User Profile: ${user.profile}`);
  }
}

// 6. פונקציה לעדכון פרופיל (רק למשתמשים רשומים)
function updateUserProfile(user: User, updates: { profile: string }): void {
  // בדיקה האם זה משתמש רשום לפני שמנסים לעדכן
  if ('profile' in user) {
    user.profile = updates.profile;
    console.log(`Updated profile for ${user.username} to: ${updates.profile}`);
  } else {
    console.log("Error: Cannot update profile for a Guest user.");
  }
}


// ==========================================
// בדיקות (כדי לראות שזה עובד בקונסול)
// ==========================================

console.log("--- Book System Check ---");

// יצירת מערך ספרים התחלתי
let library: Book[] = [
  { title: "The Hobbit", author: "Tolkien", publishedDate: "1937", available: true, genre: Genre.Fantasy }
];

// יצירת ספר חדש והוספתו
const newBook: Book = { 
  title: "Steve Jobs", 
  author: "Walter Isaacson", 
  publishedDate: "2011", 
  available: true, 
  genre: Genre.Biography 
};

library = addBook(library, newBook);
console.log("Library after adding book:", library);

// חיפוש ביוגרפיות
const biographies = searchByGenre(library, Genre.Biography);
console.log("Search Results (Biography):", biographies);

// עדכון זמינות
updateAvailability(library, "The Hobbit", false);


console.log("\n--- User System Check ---");

const guest: GuestUser = { 
  id: "1", username: "guest1", email: "none", 
  guestSessionId: "session_999" 
};

const member: RegisteredUser = { 
  id: "2", username: "sivan_dev", email: "sivan@code.com", 
  profile: "Junior Dev", lastLogin: new Date() 
};

// בדיקת תצוגה
displayUserInfo(guest);
displayUserInfo(member);

// בדיקת עדכון פרופיל
updateUserProfile(member, { profile: "Full Stack Developer" }); // אמור לעבוד
updateUserProfile(guest, { profile: "Hacker" }); // אמור להיכשל