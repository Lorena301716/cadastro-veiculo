import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import "./App.css"

const veiculoSchema = z.object({
  nome: z.string().min(2, "Nome deve ter no mínimo 2 caracteres"),
  ano: z
    .number({ invalid_type_error: "Ano deve ser número" })
    .min(1900, "Ano inválido")
    .max(new Date().getFullYear(), "Ano inválido"),
  marca: z.string().min(2, "Marca obrigatória"),
  modelo: z.string().min(2, "Modelo obrigatório"),
  cor: z.string().transform(() => "VERMELHA")
})

type VeiculoFormData = z.infer<typeof veiculoSchema>

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<VeiculoFormData>({
    resolver: zodResolver(veiculoSchema)
  })

  const onSubmit = (data: VeiculoFormData) => {
    alert(JSON.stringify(data, null, 2))
  }

  return (
    <div className="container">
      <form className="card" onSubmit={handleSubmit(onSubmit)}>
        <h2>🚗 Cadastro de Veículo</h2>

        <div className="input-group">
          <label>Nome</label>
          <input {...register("nome")} />
          {errors.nome && <span>{errors.nome.message}</span>}
        </div>

        <div className="input-group">
          <label>Ano</label>
          <input type="number" {...register("ano", { valueAsNumber: true })} />
          {errors.ano && <span>{errors.ano.message}</span>}
        </div>

        <div className="input-group">
          <label>Marca</label>
          <input {...register("marca")} />
          {errors.marca && <span>{errors.marca.message}</span>}
        </div>

        <div className="input-group">
          <label>Modelo</label>
          <input {...register("modelo")} />
          {errors.modelo && <span>{errors.modelo.message}</span>}
        </div>

        <div className="input-group">
          <label>Cor</label>
          <input {...register("cor")} />
          {errors.cor && <span>{errors.cor.message}</span>}
        </div>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  )
}

export default App