'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     * 
     * 
     */

    console.log("INTEGER:", Sequelize.DataTypes.INTEGER);
    console.log("STRING:", Sequelize.DataTypes.STRING);

      await queryInterface.createTable('Users',{
        id:{
           type:Sequelize.DataTypes.INTEGER,
           primaryKey:true,
           autoIncrement:true
        },
        username:{
          type:Sequelize.DataTypes.STRING
        }
      })
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.dropTable('Users');
  }
};


