import { Link } from 'react-router-dom';


function Navbar() {
  return (
    <nav className="bg-blue-600 shadow-xl">

        <div className="bg-blue-500 text-white rounded-lg px-6 py-3 shadow-lg flex justify-between items-center">
          <Link to = "/">
              <div className="text-2xl font-bold tracking-wide">🛍️Zomato Mall</div>
          </Link>
      
          <div className="space-x-6 text-lg font-medium">
      
            <Link to="/product" className="hover:text-yellow-300 transition-colors">Products</Link>
           
            <Link to="/seller" className="hover:text-yellow-300 transition-colors">Add Seller</Link>
            <Link to="/login" className="hover:text-yellow-300 transition-colors">  Login / Signup</Link>
          
          </div>
        </div>
   
    </nav>
  );
}

export default Navbar;
