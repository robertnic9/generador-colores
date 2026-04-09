import SingleColor from "./singlecolor";
import { nanoid } from 'nanoid';

const ColorList = ({ colores }) => {
    return (
    <section className="colors">
      {colores.map((color, index) => (
        <SingleColor 
          key={nanoid()} 
          color={color} 
          index={index} 
        />
      ))}
    </section>
  );
};


export default ColorList;