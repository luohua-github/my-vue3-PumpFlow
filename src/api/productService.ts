import type { Product } from '../types/product'

// Local mock - front-end uses local data if backend not present
export async function getProducts(): Promise<Product[]> {
  return [
    { id:1, slug:'vertical-single-stage-pump', name:'立式单级泵/管道泵', desc:'适用于供热/水处理/排污/消防等。', imageUrl:'/images/pumps/vertical-single-stage-pump.jpg' },
    { id:2, slug:'horizontal-single-stage-centrifugal-pump', name:'卧式单级离心泵', desc:'高效离心设计，节能稳定。', imageUrl:'/images/pumps/horizontal-single-stage-centrifugal-pump.jpg' }
  ]
}
export async function getProduct(slug:string): Promise<Product> { return (await getProducts()).find(p=>p.slug===slug) as Product }
