import {useState, useEffect} from 'react';

const Fetch = () => {
    const [coffee, setCoffee] = useState({});
    useEffect(() => {
        fetch('http://localhost:3000/https://coffee.alexflipnote.dev/random', {
            method: "GET",
            mode: "no-cors"
        })
        .then((res) => {
            console.log(res);
            return res.blob();
        })
        .catch((error) => {
            // error message here
            console.log(error);
        })
        .then((data) => {
            console.log(data);
            setCoffee(data);
            return data;

        })
    }, []);
    return (
        <>
            <div className="fetch-container">
                this is my fetch component
                {/* {coffee && blobToImage(coffee)} */}
            </div>
        </>
    );

}

export default Fetch;