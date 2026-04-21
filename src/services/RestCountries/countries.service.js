import countriesApi from "./countries.api";

const countriesService = {
    getCountryByName: async (name) => {
        const response = await countriesApi.get(`name/${name}`)
        return response.data
    },

    getRegionForCards: async (region) => {
        const response = await countriesApi.get(`region/${region}?fields=name,capital,region,population,flags,cca3`)
        return response.data
    },

    getAllCountriesForCards: async () => {
        const response = await countriesApi.get(`all?fields=name,capital,region,population,flags,cca3`)
        return response.data
    },

    getCountryByCode: async (code) => {
        const response = await countriesApi.get(`alpha/${code}`)
        return response.data
    }
}

/** A estrutura para pedir algo é 
 *  nomeFuncao: async (valores) => {
        const response = await countriesApi.get(`pokemon?limit=${limit}&offset=${offset}`,);
        return response.data;
    }
 * 
 */

export default countriesService;
