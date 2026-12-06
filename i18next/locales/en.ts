const en = {
  common: {
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    add: "Add",
    close: "Close",
    saving: "Saving...",
  },

  navigation: {
    home: "Home",
    lists: "Shopping Lists",
    favourites: "Favourites",
    profile: "Profile",
    settings: "Settings",
  },

  home: {
    title: "ShopMart", 
    welcome: "Never Forget Things Again!",
    description: "Create and manage your shopping lists easily.",
  },

  listsScreen: {
    title: "My Shopping Lists",
    subtitle: "Create and manage your shopping lists.",
    weeklyGroceries: "Weekly Groceries",
    weekendShopping: "Weekend Shopping",
  },

  favourites: {
    title: "My Favourite Items",
    subtitle: "Save items to reuse them in your shopping lists.",
    add: "Add favourite",
    empty: "No favourite items yet. Add one to get started.",
    loading: "Loading favourites...",
    removeTitle: "Remove favourite",
    removeMessage: "Remove this item from your favourites?",
    errorTitle: "Favourites error",
    error: "The favourites action could not be completed.",
  },

  favouriteForm: {
    createTitle: "Create Favourite",
    editTitle: "Update Favourite",
    subtitle: "Save the item details for later.",
    name: "Item name",
    namePlaceholder: "e.g. Oat milk",
    category: "Category",
    categoryPlaceholder: "e.g. Dairy alternatives",
    quantity: "Quantity",
    price: "Unit price",
    pricePlaceholder: "e.g. 2.50",
    nameRequired: "Enter an item name.",
    categoryRequired: "Enter a category.",
    invalidQuantity: "Enter a quantity greater than 0 (up to 3 decimal places).",
    invalidPrice: "Enter a valid price with up to 2 decimal places.",
    create: "Create favourite",
    update: "Save changes",
    notFound: "This favourite could not be found.",
    saveFailed: "The favourite could not be saved.",
  },

  profile: {
    title: "My Profile",
    subtitle: "This is my profile.",
    name: "Full Name",
    email: "Email Address",
    editName: "Edit full name",
    editEmail: "Edit email address",
    emailHint: "Use this address the next time you sign in.",
    nameRequired: "Enter your name.",
    emailRequired: "Enter your email address.",
    invalidName: "Name must be 1-100 characters.",
    invalidEmail: "Enter a valid email address.",
    nameUpdated: "Your name was updated.",
    emailUpdated: "Your email was updated. Use the new address next time you sign in.",
    updateFailed: "Could not update your profile.",
    loading: "Loading profile...",
    signIn: "Sign in from Home to view your profile.",
    logout: "Log Out",
    loggingOut: "Logging out...",
  },

  settings: {
    title: "Settings",
    language: "Language",
    changeLanguage: "Change language",
    english: "English",
    finnish: "Finnish",
    appearance: "Appearance",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
  },

  shopping: {
    createList: "Create Shopping List",
    addItem: "Add Item",
    remaining: "Remaining",
    purchased: "Purchased",
    total: "Total",
    item_one: "{{count}} item",
    item_other: "{{count}} items",
  },
};

export default en;