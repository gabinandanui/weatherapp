import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
const SearchBar = ({city, setCity, onSearch}) => {
  return (
    <>
    <form onSubmit={ (e)=> { e.preventDefault(); onSearch(localStorage.getItem('city')); } }>

    <Input
      type="text"
      placeholder="Enter city name"
      className="max-w-sm"
      value={city} onChange={ (e)=> {
        setCity(e.target.value);
        localStorage.setItem('city', e.target.value);
      }
    }
    />
    <Button variant="outline" className='text-white bg-blue-700 hover:bg-blue-80' onClick={()=> onSearch()}>Search</Button>
    </form>
    </>
  )
}

export default SearchBar