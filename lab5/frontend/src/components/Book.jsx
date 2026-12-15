function Book(props) {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden shadow-lg bg-white border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <div className="h-64 w-full overflow-hidden bg-gray-100">
        <img 
          src={props.image} 
          alt={props.name} 
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="p-5 flex flex-col grow justify-between">
        <h1 className="text-xl font-bold text-gray-800 line-clamp-2 mb-2">
          {props.name}
        </h1>
        
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <h2 className="text-lg font-extrabold text-emerald-600">
            {props.price}
          </h2>
          
          <h2 className="text-sm font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full flex items-center gap-1">
            <span>★</span> {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;