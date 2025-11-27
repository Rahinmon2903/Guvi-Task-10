const Foods = [
    
        {
            id: 1,
            reciepieName: "Tomato Basil Soup",
            procedure: "Blend tomatoes, basil, garlic; simmer for 15 minutes.",
            duration: 20
        },
        {
            id: 2,
            reciepieName: "Paneer Butter Masala",
            procedure: "Cook onions, tomatoes, spices; add paneer and simmer.",
            duration: 30
        },
        {
            id: 3,
            reciepieName: "Veg Fried Rice",
            procedure: "Stir-fry veggies, add rice, soy sauce, and toss well.",
            duration: 15
        },
        {
            id: 4,
            reciepieName: "Chicken Curry",
            procedure: "Sauté onions, add chicken, spices, tomato puree; cook.",
            duration: 40
        },
        {
            id: 5,
            reciepieName: "Aloo Paratha",
            procedure: "Stuff dough with spiced potato mix and cook on tawa.",
            duration: 25
        },
        {
            id: 6,
            reciepieName: "Pasta Alfredo",
            procedure: "Boil pasta, prepare creamy sauce, mix and serve.",
            duration: 20
        },
        {
            id: 7,
            reciepieName: "Egg Omelette",
            procedure: "Beat eggs, add veggies, cook on medium flame.",
            duration: 8
        },
        {
            id: 8,
            reciepieName: "Grilled Sandwich",
            procedure: "Fill bread with veggies and cheese; grill until crisp.",
            duration: 10
        },
        {
            id: 9,
            reciepieName: "Lemon Rice",
            procedure: "Mix cooked rice with lemon juice and tempered spices.",
            duration: 12
        },
        {
            id: 10,
            reciepieName: "Masala Dosa",
            procedure: "Spread batter, add potato filling, fold and serve.",
            duration: 15
        }
    

]

//get all data
export const getdata = (req, res) => {
    try {
        res.status(200).json({ message: "data  retireved success", data: Foods })



    } catch (error) {

        res.status(504).json({ message: "data not retireved" })
    }
}
//get by id
export const getById = (req, res) => {
  try {
    const recepieId = req.params.id;
    const match = Foods.find((ele) => ele.id == recepieId);

    if (!match) {
     
      return res.status(404).json({ message: "food not found" });
    }

   
    return res.status(200).json({
      message: "data retrieved successfully",
      data: match,
    });
  } catch (error) {
    res.status(504).json({ message: "server error" });
  }
};
//create Recepie
export const createRecepie = (req, res) => {
  try {
    const {reciepieName,procedure,duration}=req.body;

    const newReciepie = {
        id:Foods.length+1,
        reciepieName:reciepieName,
        procedure:procedure,
        duration:duration


    }
    Foods.push(newReciepie);
   
    return res.status(200).json({
      message: "recepie created successfully",
      data: newReciepie,
    });
  } catch (error) {
    res.status(504).json({ message: "server error in createRecepie" });
  }
};


//update Recepie
export const updateRecepie = (req, res) => {
  try {
    const RecepieId=req.params.id;
    const {reciepieName,procedure,duration}=req.body;

   const index=Foods.findIndex((ele)=>ele.id == RecepieId );
   if(index == -1){
     return res.status(404).json({
      message: "recepie not found"});

   }
   Foods[index].reciepieName=reciepieName;
   Foods[index].procedure=procedure;
   Foods[index].duration=duration;
   
   return res.status(200).json({
      message: "recepie updated successfully",
      data: Foods[index],
    });
  } catch (error) {
    res.status(504).json({ message: "server error in createRecepie" });
  }
};

//delete recepie

export const deleteRecepie = (req, res) => {
  try {
    const recepieId = req.params.id;

    const index =Foods.findIndex((ele)=>ele.id == recepieId );
    
     if(index == -1){
     return res.status(404).json({
      message: "recepie not found"});

   }
   Foods.splice(index,1);

   

   
    return res.status(200).json({
      message: "recepie deleted successfully",
     
    });
  } catch (error) {
    res.status(504).json({ message: "server error" });
  }
};


