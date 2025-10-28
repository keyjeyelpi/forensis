const Header = () => {

    const urls = [{
      title:  "Browse Discipline", 
      url: ""
    },{
      title:  "How It Works", 
      url: ""
    },{
      title:  "Giving Back", 
      url: ""
    },{
      title:  "Resources", 
      url: ""
    },{
      title:  "About Use", 
      url: ""
    }];

    return <header>
        <section className="bg-gray-500 flex justify-center p-2 text-sm">
    <span className="capitalize">
        Nothing But the Truth
    </span>
        </section>
        <section>
        <div id="left" className="flex ">
            <img src=""/>
            <ul>
                {
                    urls.map((url) =>{
                        return <li>
                            {url.title}
                        </li>
                    })
                }
            </ul>

        </div>
        <div id="right">
                <button className="uppercase p-4">Request an Expert</button>
        </div>
        </section>
      </header>
}

export default Header;