import { useState, useEffect } from "react";

// export function useFetchMedicos({ reloadMedicos }) {
//   const [medicos, setMedicos] = useState([]);

//   useEffect(() => {
//     const getMedicosBd = async () => {
//       const resultMedico = await fetch(
//         "http://localhost/pruebaServidor/getMedicos.php",
//       );

//       const resposive = await resultMedico.json();
//       setMedicos(resposive);
//     };

//     getMedicosBd();
//     console.log(medicos);
//   }, [reloadMedicos]);

//   return { medicos };
// }
