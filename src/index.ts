const axios = require('axios');

interface User {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

const TARGET_COMPANY = 'Romaguera-Crona';

async function fetchUsers() {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users');
    const users: User[] = response.data;


    const filtered = users.filter(user => user.company.name === TARGET_COMPANY);

    filtered.forEach(user => {
      console.log(`Name: ${user.name}`);
      console.log(`Email: ${user.email}`);
      console.log(`Company: ${user.company.name}`);
      console.log('-------------------------');
    });

  } catch (error) {
    console.error('Error fetching users:', error);
  }
}

fetchUsers();
