function getUser() {
    return new Promise(function (resolve, reject) {
        setTimeout((
            resolve({ user: true })
        ), 100)
    })
}


function getUserStates(user) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            resolve({
                userStates: user
            })
        }, 150)
    })
}


async function main() {

    let a = []
    a.length = 100;
    let result = {}
    console.time()
    for (let i = 0; i < a.length; i++) {
        let user = await getUser()
        let userStates = await getUserStates(user)
        result[i] = userStates
    }
    console.timeEnd()
}

async function main2() {

    let a = []
    a.length = 100;
    let result = {}
    let pr1 = []
    let pr3 = []
    console.time()
    for (let i = 0; i < a.length; i++) {
        pr1.push(getUser())
    }
    const pr2 = await Promise.all(pr1)
    // console.log('p2 :>> ', pr2);
    for (let i = 0; i < pr2.length; i++) {
        const element = pr2[i];
        pr3.push(getUserStates(element))
    }
    const pr4 = await Promise.all(pr3)
    for (let i = 0; i < pr4.length; i++) {
        const element = pr4[i]
        result[i] = element
    }
    // console.log('result :>> ', result);
    console.timeEnd()
}
async function main4() {

    let a = []
    a.length = 100;
    let result = {}
    let pr1 = []
    let pr3 = []
    console.time()
    for (let i = 0; i < a.length; i++) {
        pr1.push(getUser().then((user) => {
            return getUserStates(user)
        }))
    }
    const pr2 = await Promise.all(pr1)
    // console.log('pr2 :>> ', pr2);
    // console.log('p2 :>> ', pr2);
    // for (let i = 0; i < pr2.length; i++) {
    //     const element = pr2[i];
    //     pr3.push(getUserStates(element))
    // }
    // const pr4 = await Promise.all(pr3)
    for (let i = 0; i < pr2.length; i++) {
        const element = pr2[i]
        result[i] = element
    }
    console.log('result :>> ', result);
    console.timeEnd()
}

async function main3() {

    let a = []
    a.length = 100;
    let result = {}

    console.time()
    for (let i = 0; i < a.length; i++) {

        getUser().then((user) => {
            getUserStates(user).then((userStates) => {
                result[i] = userStates
                // console.log('result :>> ', result);
                return result
            }).then((result2) => {

            })
        })
    }
    // console.log('result :>> ', result);
    console.timeEnd()
}


// main()
// main2()

// main3()
main4()