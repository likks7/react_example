import React from 'react'

function Page1() {

    const handleSubmit = (e) =>{
        alert(e);
    };
    // const handleSubmits =()=>{
    //     alert("Click");
    // };
    return (
        <div>
            <form>
                <label>Enter the name</label>
                <input type="text" />
                <input type="submit" onClick={()=> handleSubmit("Click")}/>
                


            </form>
        </div>
    );

}

export default Page1
