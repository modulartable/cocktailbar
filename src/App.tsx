import React, { useEffect, useState } from "react";
import { SearchBox } from "./features/SearchBox";
import { Cards } from "./features/Cards";
import { Button } from "./features/Button";
import { Modal } from "./features/Modal";
import { ICocktails, IDrinkProps, IEventProps } from "./interfaces/Interfaces";
import dots from "./icons/dots.svg"

function App() {
  //Contains the searchbox's input value
  const [search, setSearch] = useState("");

  //Declare's a state to hold the data from the API
  const [data, setData] = useState([] as ICocktails[]);

  //Controls visibility of error message for input validation
  const [error, setError] = useState(false);

  //Controls visibility of directions and receipe modal popup
  const [modal, setModal] = useState(false);

  //Keeps track of which drink is selected in order to display the correct recipe and directions in the modal pop-up
  const [drink, setDrink] = useState({});

  //Keeps track of which ingredients to show in the recipe and directions modal
  const [ingredients, setIngredients] = useState<(string | undefined)[]>([]);

  //Keeps track of which measurements to show in the recipe and directions modal
  const [measurements, setMeasurements] = useState<(string | undefined)[]>([]);

  //Combines the exact measurements with the ingredients to create the exact receipe
  const [exactRecipe, setExactRecipe] = useState<(string | undefined)[]>([]);

  const [loadingResults, setLoadingResults] = useState(true);

  const [loadingRecipe, setLoadingRecipe] = useState(true);

  //Async await using the fetch API to fetch the cocktail data from TheCocktaiLDB's free API
  let cocktails = async () => {
    //Fetch the data
    const response = await fetch(
      `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${search}`
    );

    //Set results to the JSON data received from the API
    const results = await response.json();

    //If the HTTP request response is bad displays an error and resets the searchbox
    if (response.status >= 400) {
      setSearch("");
      setError(true);
      throw new Error("Server responded with error!");
    }
    //If everything is successful the data state is set to the JSON state and the searchbox is cleared
    setData(results.drinks);
    setSearch("");
    setLoadingResults(false);
    setTimeout(() => {setLoadingResults(true)}, 1500)
  };

  //Clears the searchbox input and sets the data back to an empty array
  const clearHandler = () => {
    setSearch("");
    setData([]);
    setError(false);
    setLoadingResults(true);
  };

  //Regex to check for any numbers inputted to the search box
  const searchValidation: RegExp = /\d+/;

  //Tests user input against the regex as well as for no text or blank empty space to control the component
  const searchHandler = () => {
    if (
      searchValidation.test(search) === true ||
      search === "" ||
      search === " "
    ) {
      setError(true);
      setTimeout(() => setError(false), 7000);
      console.log(error);
    } else {
      cocktails();
    }
  };

  //Empty array to hold the ingredients pushed by the getIngredients function below
  const filteredIngredients: (string | undefined)[] = [];

  const getIngredients = (drink: IDrinkProps) => {
    /*Each drink object has the properties strIngredient1 through strIngredient15
    this checks each property to determine if it's a string and checks that it's not an empty string, if it passes
    those two conditions then it is pushed to the filteredIngredients array and displayed in the modal popup for the drink the user selects.*/

    for (let i = 0; i <= 14; i++) {
      //Checks that the current ingredient is a string, if not the message is console logged
      if (typeof drink[`strIngredient${i}`] !== "string") {
        console.log(typeof drink[`strIngredient${i}`], "Detected");

        //Checks if the current ingredient is an empty string if so the message is console logged
      } else if (drink[`strIngredient${i}`] === "") {
        console.log("Empty string detected");
      } else {
        //If the checks above pass the ingredient is pushed to the filteredIngredients array

        filteredIngredients.push(drink[`strIngredient${i}`]);
      }
      //Once the for lopp finishes the filteredIngredients array is set to the ingrdients state and displayed in the modal pop-up
      setIngredients(filteredIngredients);
    }
  };

  //Empty array to hold the measurements pushed by the getMeasurements function below
  const filteredMeasurements: (string | undefined)[] = [];

  const getMeasurements = (drink: IDrinkProps) => {
    /*This function works the same way as the getIngredients function*/

    for (let i = 0; i <= 14; i++) {
      //Checks that the current measurement is a string, if not the message is console logged
      if (typeof drink[`strMeasure${i}`] !== "string") {
        console.log(typeof drink[`strMeasure${i}`], "Detected");

        //Checks if the current measurement is an empty string if so the message is console logged
      } else if (drink[`strMeasure${i}`] === "") {
        console.log("Empty string detected");
      } else {
        //If the checks above pass the measurement is pushed to the filteredIngredients array

        filteredMeasurements.push(drink[`strMeasure${i}`]);
      }
      //Once the for lopp finishes the filteredMeasurements array is set to the ingrdients state and displayed in the modal pop-up
    }
    setMeasurements(filteredMeasurements);
    getExactRecipe(ingredients, measurements);
  };

  //Runs the ingredient and measurements finder again each time a new drink is assigned to the drink state
  useEffect(() => {
    getIngredients(drink);
    getMeasurements(drink);
  }, [drink]);

  const getExactRecipe = (
    ingredients: (string | undefined)[],
    measurements: (string | undefined)[]
  ) => {
    let exactArray: string[] = [];
    if (ingredients.length > 0) {
      for (let i = 0; i < filteredIngredients.length; i++) {
        if (
          `${filteredIngredients[i]}` === "undefined" ||
          `${measurements[i]}` === "undefined"
        ) {
          //Do nothing
        } else {
          exactArray.push(`${filteredIngredients[i]} ${measurements[i]}`);
          setExactRecipe(exactArray);
        }
      }
    }
  };

  //Handles key presses inside the searchbox component to trigger the submit and clear functiosn via the Enter and Escape keys.
  const handleKeyDown = (event: IEventProps) => {
    if (event.key === "Enter") {
      searchHandler();
    } else if (event.key === "Escape") {
      clearHandler();
    }
  };

  //
  return (
    <div className="box-border m-0 p-0 text-paratone bg-highlight min-h-screen">
      <header
        className={
          data.length > 0
            ? "flex flex-col justify-center items-center flex-wrap max-w-full lg:flex-row 2xl:flew-row animate-fadeIn"
            : "flex flex-col justify-center items-center flex-wrap max-w-full lg:flex-row 2xl:flew-row h-screen animate-fadeIn"
        }
      >
        <SearchBox
          search={search}
          setSearch={setSearch}
          error={error}
          handleKeyDown={handleKeyDown}
        />
        <Button
          title="Submit"
          onClick={() => {
            searchHandler();
          }}
        />
        <Button
          title="Clear"
          onClick={() => {
            clearHandler();
          }}
        />
      </header>

      {
        //If the modal state is true, modal is displayed when the user clicks on recipe & directions
        modal ? (
          <Modal
            drink={drink}
            setModal={setModal}
            modal={modal}
            recipe={exactRecipe}
            measurements={measurements}
            loadingRecipe={loadingRecipe}
            setLoadingRecipe={setLoadingRecipe}
          />
        ) : (
          ""
        )
      }
      <div className="flex justify-center items-center p-3 h-full flex-grow bg-highlight animate-fadein">
        <div>
          {
            //If no search has been performed display the header below
            loadingResults === false ? (
              <div className="flex justify-center items-center h-screen w-full">
              <img src={dots} alt="loading animation" />
              </div>
            ) : (
              <Cards
                data={data}
                modal={modal}
                setModal={setModal}
                setDrink={setDrink}
                setLoadingRecipe={setLoadingRecipe}
              />
            )
          }
        </div>
      </div>
    </div>
  );
}

export default App;
