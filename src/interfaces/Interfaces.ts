import { Dispatch, SetStateAction, ReactElement } from "react";

export interface ICocktails {
    strDrink?: string,
    strDrinkThumb?: string,
    strInstructions?: string,
    strIngredient?: string,
    strMeasure?: string,
    }

    export interface IDrinkProps extends ICocktails {
      [index: string]: (string | undefined),
    }

export interface IModalProps {
    drink: IDrinkProps,
    setModal: Dispatch<SetStateAction<boolean>>,
   loadingRecipe: boolean,
    recipe: (string | undefined)[],
    modal: boolean,
    measurements: (string | undefined)[],
    setLoadingRecipe: Dispatch<SetStateAction<boolean>>,
  }
  
  
export interface IAPIData {
    data: ICocktails[],
    modal: boolean,
  setModal: Dispatch<SetStateAction<boolean>>,
  setDrink: Dispatch<SetStateAction<ICocktails>>,
  setLoadingRecipe: Dispatch<SetStateAction<boolean>>,
  };
  

  //Declare the searchbox's prop types
export interface SearchProps {
  setSearch: Dispatch<SetStateAction<string>>;
  handleKeyDown: (event: IEventProps) => void;
  search: string;
  error: boolean;
};

export interface IEventProps {
key: string,
}

  export interface IErrorProps {
    children: ReactElement,
  }
  
  export interface IErrorState {
    hasError: boolean,
  }
  