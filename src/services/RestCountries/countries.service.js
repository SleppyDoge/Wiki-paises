import countriesApi from "./countries.api";

const countriesService = {
    getCountryByName: async (name) => {
        const response = await countriesApi.get(`name/${name}`)
        return response.data
    }
};

/** A estrutura para pedir algo é 
 *  nomeFuncao: async (valores) => {
        const response = await countriesApi.get(`pokemon?limit=${limit}&offset=${offset}`,);
        return response.data;
    }
 * 
 */

export default countriesService;
