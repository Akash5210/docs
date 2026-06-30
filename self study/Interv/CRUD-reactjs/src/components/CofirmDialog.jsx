function ConfirmDialog({ deletePerson, handleDialogModel, selectedPerson }) {
  return (
    <div className="bg-white w-80 h-40 rounded-3 border m-2 p-20 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-between">
      <header className="bg-blue-100 h-10 border-bottom flex justify-between items-center px-2">
        <h2>Confirm</h2>
        <button onClick={() => handleDialogModel(false)} className="text-white bg-red-300 h-6 w-5 cursor-pointer">X</button>
      </header>
      <section className="bg-white h-30">Do you want to remove {selectedPerson?.firstName}?</section>
      <footer className="bg-blue-100 flex justify-end gap-1 h-10 border-top">
        <button
          onClick={deletePerson}
          className="text-white w-20 px-4 bg-green-400 hover:bg-green-600 cursor-pointer"
        >
          Confirm
        </button>
        <button
          onClick={() => handleDialogModel(false)}
          className="text-white w-20 bg-blue-400 hover:bg-blue-600 cursor-pointer"
        >
          Cancel
        </button>
      </footer>
    </div>
  );
}

export default ConfirmDialog;
