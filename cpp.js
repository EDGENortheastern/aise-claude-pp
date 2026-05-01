const add = (nums) => {
    listNums = nums.split(',')
    listNumbers = listNums.map(Number);
    return listNumbers.reduce((acc, i) => acc+i, 0);
};

module.exports = {add};