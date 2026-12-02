import { useState } from "react";
import { Flame, Droplets, Wind, Shovel, Sparkles } from "lucide-react";

export default function Quiz() {
  
  return (
    <div className="flex gap-8 p-8 pt-32">
      <div className="category">
        <h4><Flame size={24}/> Fire</h4>   
        <div>
        How could the logo design help you hit your business objectives?
        </div>
      </div>
      <div className="category">
        <h4><Droplets size={24}/> Water</h4>   
        <div>
        What is the brand story that you would like to tell?
        </div>
      </div>
      <div className="category">
        <h4><Wind size={24}/> Air</h4>   
        <div>
        In what key circumstances would the logo be responsible for drawing customers towards your brand (farmers markets/online/anywhere else)?
        </div>
      </div>
      <div className="category">
        <h4><Shovel size={24}/> Earth</h4>   
        <div>
        What is the brand story that you would like to tell?
        </div>
      </div>
      <div className="category">
        <h4><Sparkles size={24}/> Ether</h4>   
        <div>
        What expansion approaches are planned (event collaborations, community worshops)?
        </div>
      </div>
    </div>
  )
}
