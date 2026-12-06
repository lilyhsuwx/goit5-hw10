import { Component } from "react";

class Filter extends Component{

    render(){

        const {onFilterChange, filter} = this.props

        return(
            <>
                <input onChange={onFilterChange} value={filter} type="text" />
            </>
        )
    }
}

export default Filter