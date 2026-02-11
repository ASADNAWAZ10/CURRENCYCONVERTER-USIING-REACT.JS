import React, { useEffect, useState } from "react";
import "./CurrencyConverter.css";
import { SyncLoader } from "react-spinners";

const CurrrencyConverter = () => {
  const [currenies, setcurrenies] = useState([]);
  const [fromcurrency, setfromcurrency] = useState();
  const [Tocurrency, setTocurrency] = useState();
  const [amount, setamount] = useState();
  const [result, setresult] = useState();
  const [laoder, setloader] = useState(false)

  useEffect(() => {
    const getcurrenies = async () => {
      const res = await fetch("https://api.frankfurter.dev/v1/currencies");
      const data = await res.json();
      console.log(Object.keys(data));
      setcurrenies(Object.keys(data));
    };

    getcurrenies();
  }, []);

  const FromCurrencies = (e) => {
    console.log(e.target.value);
    setfromcurrency(e.target.value);
  };

  const Tocurrencies = (e) => {
    console.log(e.target.value);
    setTocurrency(e.target.value);
  };

  const converterCurrency = async () => {
    setloader(true)
    const res = await fetch(
      `https://api.frankfurter.dev/v1/latest?amount${amount}=${fromcurrency}&symbols=${Tocurrency}`
    );
    const data = await res.json();
    console.log(data.rates[Tocurrency]);
    setresult('converted amount :' + data.rates[Tocurrency] + " " + Tocurrency);
    setloader(false);
    console.log(result)
   
    
  };

  const totalamount = (e) => {
    console.log(e.target.value);
    setamount(e.target.value);
  };
  return (
    <div className="container">
      <div className="select">
        <div>
          <p>From</p>
          <select value={fromcurrency} onChange={FromCurrencies}>
            {currenies.map((val, index) => {
              console.log(val);

              return (
                <option value={val} key={index}>
                  {val}
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <p>TO</p>
          <select value={Tocurrency} onChange={Tocurrencies}>
            {currenies.map((val, index) => {
              console.log(val);

              return (
                <option value={val} key={index}>
                  {val}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      <div className="amountContainer">
        <p>Amount</p>
        <input type="text" placeholder="enter amount" onChange={totalamount} />
      </div>

      <div className="convertBtn">
        <button onClick={converterCurrency}>Converter</button>
      </div>

          {laoder? <SyncLoader loading={laoder} color="blue" />: <p>{result}</p> }

      
    </div>
  );
};

export default CurrrencyConverter;
