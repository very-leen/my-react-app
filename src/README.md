# REACT Full Course
- Day 1:  Introduction to react components.
         Created Header, Food & Footer components

- Day 2: *Card components*: created card component with img, header and paragraph
         learnt naming convention for className in react
         -How to add image to component via importation

       :  *CSS styling*: Methods of styling: - External
                                            - Module
                                            - inline
         -Inline styling is written in JS syntax

- Day 3: *Props, PropTypes & defaultProps*
        -created reusable student component
        -how to implement defaultProps in React19

- Day 4: *Conditional rendering*
        -UserLogIn.jsx
        -conditional rendering using ternary operator

       : *Rendering Lists*
        -List.jsx
        -Implemented sort() & filter()
        _Using shortCircuiting (&&) in place of ternary operator

- Day 5: *Click events*
        -Button.jsx
        -Listened for callbacks with & without parameters.
        -Listened and captured the event object & used it to change textContent
        -ProfilePicture.jsx
        -Added click eventListener to image and captured the event object and used it to hide image    onClick.
        -**Summary: event object can be used for multiple operations

       : *useState hook*
        - MyComponents.jsx
        -useState() = [stateVariable, setterFunction]
        - setterFunction changes value of stateVariable
        - to assign stateVariable default value: 
                - const [stateVariable, setter] = useState("defValue");
        - setter function must begin with keyword 'set' eg: setCount

- Day 6: *onChange()*
        -MyComponent.jsx
        -impelemented state with onChange() attribute for [input, textarea, select, radio]

- Day 7: *Color Picker App*
        -ColorPicker.jsx

       : *Updater/callback functions for setters/asynchrony*
        -CallbackState.jsx
        -demonstrates updating state variable using previous state in a callback function to allow for safe updates of the previous state instead of overwriting like when updating state variable directly, since React batches state updates for perfomance reasons hence use callback to update pending previous state.
        -This is useful for multiple updates and asynchronous functions.

- Day 8: *updating object in state*
        -ObjectState.jsx
        - access to values ={object.key} eg: <p> {car.year} </p>
        - setter function: setCar({year: 2022}) ❌! Replaces entire object
          hence to update: setCar({...car, year: 2022}) ✅ js replaces old key: value pair with the newest matching key with its value since object can't contain similar keys.
       
       : *updating arrays in state*
        - ObjectState.jsx
        - .map & .filter always take (element, index) pair as arguments. (_, i) '_' is a naming convention for saying ignore this element for instance when doing .map() and you only need the index.
        - Decided to use querySelector to access input value but could have also used another useState() for input and implement its state within setter setFood.

       : *updating array with objects*
        - ObjectState.jsx