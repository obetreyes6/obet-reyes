
export interface Article {
  title: string
  description: string
  date: string
  to:string
}




export const articles:Article[] = [
    {
       title:"Y Cómo Funcionan las Computadoras?",
       description:"En esencia, una computadora es una máquina capaz de procesar información utilizando circuitos electrónicos.",
       date:"15 de enero del 2025",
       to:"https://substack.com/history/post/154912317" 
    },
    {
        title:"Introducción a los sistemas operativos",
        description:"un sistema operativo es un software que controla las operaciones y los recursos del hardware además que permite a las aplicaciones como el navegador, Excel, Microsoft Word interactuar con el hardware",
        date:"marzo 13 del 2024",
        to:"https://substack.com/history/post/142601130"
    },
    {
        title:"notación Big O",
        description:"a notación Big O nos permite analizar, la eficiencia y el rendimiento de los algoritmos, pero no es como tal que vallamos a obtener segundos o milisegundos como respuesta al calcular la eficiencia",
        date:"marzo 14 del 2024",
        to:"https://substack.com/history/post/142601410",
    },
    {
        title:"profundizando en redis",
        description:"Redis es ampliamente utilizado como una capa de caché en aplicaciones web y móviles.",
        date:"11 de agosto del 2024",
        to:"https://substack.com/history/post/146091004"
    },
    {
        title:"mutabilidad e inmutabilidad en javascript",
        description:"la mutabilidad se define como los tipos de datos a los que se pueden acceder y cambiar en la memoria por otor lado la inmutabilidad es el dato el cual no puede ser cambiado despues de almacenarlo pero aun puede ser accedido",
        date:"18 de abril del 2024",
        to:"https://substack.com/history/post/143713479"
    }
]
