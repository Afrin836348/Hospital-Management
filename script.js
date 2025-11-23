// actions.js

// Optional: console log to verify JS is loaded
console.log("Actions JS loaded");

// Add click events to each action icon inside the action column
document.addEventListener('DOMContentLoaded', function () {
  // Select all action columns
  const actionCols = document.querySelectorAll('.actions-col');

  actionCols.forEach(col => {
    // Each "row" in the action column is the div containing 3 SVGs
    const rows = col.querySelectorAll('div[style*="width:100px"]');
    
    rows.forEach(row => {
      const [edit, view, del] = row.querySelectorAll('svg');

      // EDIT CLICK
      if(edit){
        edit.style.cursor = 'pointer';
        edit.addEventListener('click', () => {
          alert('Edit clicked!');
        });
      }

      // VIEW CLICK
      if(view){
        view.style.cursor = 'pointer';
        view.addEventListener('click', () => {
          alert('View clicked!');
        });
      }

      // DELETE CLICK
      if(del){
        del.style.cursor = 'pointer';
        del.addEventListener('click', () => {
          if(confirm('Are you sure you want to delete this report?')){
            alert('Deleted (demo)');
          }
        });
      }
    });
  });

  // ---------------------------
  // ⭐ PROFILE BOX CLICK EVENT
  // ---------------------------
  const profileBox = document.getElementById("profileBox");
  if (profileBox) {
    profileBox.style.cursor = "pointer";
    profileBox.addEventListener("click", function () {
      alert("Profile icon clicked!");
    });
  }



  
// SIGN OUT CLICK EVENT
const signOutBtn = document.getElementById("signOutBtn");

if (signOutBtn) {
    signOutBtn.style.cursor = "pointer";
    signOutBtn.addEventListener("click", function () {
        alert("Signed out!");
    });
} else {
    console.log("❌ signOutBtn NOT found");
}



});