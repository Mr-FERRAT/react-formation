import Child from "./Child"
export default function Container() {
  return (
    <div>
      <h1>Props children</h1>
        <Child>
          <h1>Lorem ipsum dolor sit amet.</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem asperiores tenetur, illo facilis delectus eius.
          </p>
        </Child>
        <Child>
          <button>Valider</button>
        </Child>
        <Child>
          <input type="text" />
          <input type="text" />
          <input type="text" />
        </Child>
    </div>
  )
}
