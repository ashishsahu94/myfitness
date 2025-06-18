
// Unit tests for: _hideModalHandler




const  = require('../bootstrap.min');



// Import necessary modules and functions
describe('_hideModalHandler() _hideModalHandler method', () => {
  let modalElement;
  let modalInstance;

  beforeEach(() => {
    // Set up a mock DOM element for the modal
    modalElement = document.createElement('div');
    modalElement.classList.add('modal');
    document.body.appendChild(modalElement);

    // Create a new instance of the Modal class
    modalInstance = new Modal(modalElement);
  });

  afterEach(() => {
    // Clean up the DOM
    document.body.removeChild(modalElement);
  });

  describe('Happy Paths', () => {
    test('should hide the modal when _hideModalHandler is called', () => {
      // Arrange
      modalElement.classList.add('show');

      // Act
      modalInstance._hideModalHandler();

      // Assert
      expect(modalElement.classList.contains('show')).toBe(false);
    });

    test('should trigger hidden.bs.modal event after hiding the modal', () => {
      // Arrange
      const hiddenEventHandler = jest.fn();
      modalElement.addEventListener('hidden.bs.modal', hiddenEventHandler);

      // Act
      modalInstance._hideModalHandler();

      // Assert
      expect(hiddenEventHandler).toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    test('should handle calling _hideModalHandler on a modal that is not shown', () => {
      // Arrange
      modalElement.classList.remove('show');

      // Act
      modalInstance._hideModalHandler();

      // Assert
      expect(modalElement.classList.contains('show')).toBe(false);
    });

    test('should not throw an error if _hideModalHandler is called multiple times', () => {
      // Arrange
      modalElement.classList.add('show');

      // Act & Assert
      expect(() => {
        modalInstance._hideModalHandler();
        modalInstance._hideModalHandler();
      }).not.toThrow();
    });
  });
});

// End of unit tests for: _hideModalHandler
