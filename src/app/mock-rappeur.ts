import { rappeurs } from "./rappeurs";


export const RAPPEURE: rappeurs[] = [
    {
        id: 1,
         hp: 100, 
         cp: 150,
         name: 'damso', 
         picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSL7hg2U6dIjLuFOtaawvXeW13j_W2iMsEXpRwWI-IS69Mv7dCjIrcpc6mFCwFq-mQ0P8GDW7YPvriJU6QZ3nav5foFZZF_6moUaDDbGalKXQ&s=10', 
         types: ['lyricist','poet'], 
         created: new Date()
    },
    {
        id: 2,
        hp: 90,
        cp: 130,
        name: 'nekfeu',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReMJck9z-FDpkjUqqrkU49i7EKfKDKrNowMa7w4PJEVUl_9i7T78Qu5zqvAIy9vSXmEQu47ZNQgcQpPX3ZDzfnMy-3MnngDXbWADpovTL9&s=10', 
        types: ['poet'], 
        created: new Date()
    },
    {
        id: 3, 
        hp: 80,
        cp: 120, 
        name: 'jul', 
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUV1vsIm_7b4AxEIh1GMOrzISCl31hC5k1qHuC1zxPV56mUuI_MtIdQ-Q9f4AFTJsdiOPq2FGQQ6RahZEgwfMcPWW0urhBbpAhwBF0H-3X&s=10', 
        types: ['party'], 
        created: new Date()
    },
    {
        id: 4,
        hp: 70,
        cp: 110,
        name: 'booba',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwvsCYZ1_vCT6OcBCOEHRyru_e8D6V4FqwHGQdh6M625N6fSe5sHogAMiuupUFP_t5NLh9aKYf1mKlcq6HaZJL_bCnX1-cTK15lylcV8tFHw&s=10',
        types: ['melodic','brutale'],
        created: new Date()
    },
    {
        id: 5,
        hp: 85,
        cp: 125,
        name: 'soprano',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHWKrwILfcmWYNW0glTuRDSxd0bIC3HWxxJWueqZx26NUsUWQZwg8IoilY-2ajQ1ujRtpgigJQhvpPAx5QKZOpJ66HPkMuCoyKQrkLLWhG&s=10',
        types: ['melodic', 'party'],
        created: new Date()
    },
    {
        id: 6,
        hp: 95,
        cp: 135,
        name: 'lefa',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5Abgo2W_hwi19Pur3C_YbW1oVgrMYEYN2Lxmd6Mn5497e76_oCPsBiT4oizexw5Q9NAUhiw_I_-fNIFuI_O-zjEl_mRkRrzh1aiu4ZJ745A&s=10',
        types: ['melodic','poet'],
        created: new Date()
    },

    {
        id: 7,
        hp: 88,
        cp: 128,
        name: 'gazo',
        picture: 'data:image/jpeg;base64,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',
        types: ['trap', 'brutale'],
        created: new Date()
    },
    {
        id: 8,
        hp: 92,
        cp: 132,
        name: 'niska',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWH_xPCSerJOODiO0vILlW3ziMCNaRjwrphzGy0X0ElNybTNcGE4b4HunTm9rCoeD3f3rn0yok8hePBPG4KIyMBYER4o7WR6WK2AqKg-_u&s=10',
        types: ['bruit'],
        created: new Date()
    },
    {
        id: 9,
        hp: 78,
        cp: 118,
        name: 'kaaris',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQve3TyKKGnJggJ2bM2YelfpWjI8FEeE1fM9F__yrtK95_udflR0kxVmJsVH8aNyqknQf7EUVV8Li0UBhv1Ry9iIIO9OF9njCE5aqfPOO0Log&s=10',
        types: ['brutale'],
        created: new Date()
    },
    {
        id: 10,
        hp: 83,
        cp: 123,
        name: 'franglish',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHcClURgrJRFeZpevF5oD0X-s5dmCWM3BE03guVuzR4LldAZuHvJVrdc2krlcRXF5AtQjMJEEr4Y0r_fUwtI2aQWlzRgGyUdPijuh213yE&s=10',
        types: ['love'],
        created: new Date()
    },
    {
        id: 11,
        hp: 89,
        cp: 129,
        name: 'maes',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTp17LxZlN2kS3nrdlE5jgAzyWS7PrEc7qmrUKhwMl3fcsMuKW_dwM8KDHplX3BjWtRMsXU8J6l86R912BE8BJpYjjqAqND9TcGwhpDvO-n&s=10',
        types: ['intrigant'],
        created: new Date()
    },
    {
        id: 12,
        hp: 91,
        cp: 131,
        name: 'kalash',
        picture: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEiS2sC0w1A56jIYQ0cJ5uJa95K24T3gZL7iZZOSKrJ1oyF23LhZfrcCwV7mO-Wg3qvoW_lLarDPGZRsXKb-Uaq07hhhSqVJM-XUsGs0FDWg&s=10',
        types: ['melodic'],
        created: new Date()
    }



];