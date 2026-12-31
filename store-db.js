import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const SUPABASE_URL = 'https://tpgiuzzfvwypvdxkqjrw.supabase.co';
export const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRwZ2l1enpmdnd5cHZkeGtxanJ3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MTU4MzgsImV4cCI6MjExNDE5MTgzOH0.XFyRwydMs-NgMtn2sKUpR0HxXqBepsHuc9-K7CMKiIE';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const DEFAULT_PRODUCTS = [
  { id: 1, name: 'بودرة ماغنيسيوم نقية (بلوك 8 قطع)', category: 'chalk', price: 380, oldPrice: 450, badge: 'الأكثر مبيعاً', stock: 25, sold: 9, image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=700&q=80', description: 'ماغنيسيوم طبيعي 100% لثبات مثالي لليدين أثناء تمارين العقلة والحلق.' },
  { id: 2, name: 'جوانتي جمباز جلد طبيعي احترافي', category: 'grips', price: 520, oldPrice: 650, badge: 'جديد', stock: 15, sold: 4, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=80', description: 'حماية فائقة لراحة اليد والمعصم من الاحتكاك والتمزق أثناء التمرين.' },
  { id: 3, name: 'مجموعة أستك مقاومة ومرونة (5 مستويات)', category: 'bands', price: 420, oldPrice: 500, badge: 'عرض خاص', stock: 20, sold: 6, image: 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=700&q=80', description: 'مثالية لتمارين الإطالة والمرونة وتقوية العضلات للاعبي الجمباز.' },
  { id: 4, name: 'كرة ماغنيسيوم قابلة لإعادة التعبئة', category: 'chalk', price: 160, oldPrice: 200, badge: '', stock: 18, sold: 5, image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=700&q=80', description: 'تقلل الفوضى وتوزع البودرة بالتساوي داخل حقيبة التمرين.' },
  { id: 5, name: 'مشد معصم طبي داعم للجمباز', category: 'grips', price: 240, oldPrice: 300, badge: 'مميز', stock: 12, sold: 9, image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80', description: 'دعم قوي لمفصل الرسغ لتقليل الإجهاد أثناء حركات الارتكاز والهبوط.' },
  { id: 6, name: 'حقيبة تدريب جمباز مقاومة للماء', category: 'apparel', price: 680, oldPrice: 800, badge: 'كمية محدودة', stock: 8, sold: 6, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80', description: 'سعة كبيرة وجيوب مخصصة للملابس والبودرة وزجاجة المياه.' }
];

export function mapDbProduct(row) {
  return {
    id: Number(row.id),
    name: row.name,
    category: row.category,
    badge: row.badge || '',
    price: Number(row.price),
    oldPrice: Number(row.old_price || 0),
    stock: Number(row.stock || 0),
    sold: Number(row.sold || 0),
    image: row.image,
    description: row.description
  };
}

export async function fetchProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('id', { ascending: true });

  if (error) throw error;
  return (data || []).map(mapDbProduct);
}

export async function upsertProduct(product) {
  const payload = {
    id: Number(product.id),
    name: product.name,
    category: product.category,
    badge: product.badge || '',
    price: Number(product.price) || 0,
    old_price: Number(product.oldPrice ?? product.old_price ?? 0) || 0,
    stock: Number(product.stock) || 0,
    sold: Number(product.sold) || 0,
    image: product.image || '',
    description: product.description || '',
    updated_at: new Date().toISOString()
  };

  const { error } = await supabase.from('products').upsert(payload);
  if (error) throw error;
}

export async function removeProduct(id) {
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw error;
}

export async function createOrder(order) {
  const { error } = await supabase.from('orders').insert(order);
  if (error) throw error;
}

export async function fetchOrderById(orderId) {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('order_id', orderId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function fetchOrders() {
  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function updateOrderStatus(orderId, { step, eta, note }) {
  const { error } = await supabase
    .from('orders')
    .update({ step, eta, note, updated_at: new Date().toISOString() })
    .eq('order_id', orderId);

  if (error) throw error;
}
