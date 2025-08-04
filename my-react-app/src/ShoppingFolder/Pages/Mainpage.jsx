import React, { useState } from 'react'
import Header from '../Componants/Header'
import Banner from '../Componants/Banner'
import Footer from '../Componants/Footer'
import Collections from '../Componants/Collections'
import { Gents } from '../data'
import { Ladies } from '../data'
import LadiesCollection from '../Componants/LadiesCollection'



export const Mainpage = () => {

  let [gentsFashion, setgentsFashion] = useState(Gents)
  let [ladiesFashion, setladiesFashion] = useState(Ladies)

  console.log(Ladies)
  console.log(Gents)



  return (
    <div>
      <Header />
      <Banner />
      <Collections gentsFashion={gentsFashion} />
      <LadiesCollection ladiesFashion={Ladies} />
      <Footer />
    </div>
  )
}
