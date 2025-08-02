-- Insert categories
INSERT INTO categories (name, description) VALUES
('Colorida', 'Plumas con colores vibrantes y llamativos'),
('Elegante', 'Plumas sofisticadas para ocasiones especiales'),
('Suave', 'Plumas en tonos pastel y suaves'),
('Natural', 'Plumas que evocan la naturaleza'),
('Mística', 'Plumas con toques mágicos y místicos'),
('Lujosa', 'Plumas premium de alta calidad')
ON CONFLICT DO NOTHING;

-- Insert products
INSERT INTO products (name, description, price, category_id, image_url, stock_quantity, rating, review_count) VALUES
('Pluma Arcoíris', 'Una hermosa pluma con todos los colores del arcoíris, perfecta para decoración', 25.99, 1, '/placeholder.svg?height=300&width=300', 50, 5.0, 24),
('Pluma Dorada', 'Pluma dorada brillante que añade elegancia a cualquier espacio', 32.99, 2, '/placeholder.svg?height=300&width=300', 30, 4.0, 18),
('Pluma Rosa Pastel', 'Delicada pluma en tono rosa pastel, ideal para ambientes románticos', 19.99, 3, '/placeholder.svg?height=300&width=300', 75, 5.0, 31),
('Pluma Azul Cielo', 'Pluma en hermoso tono azul cielo que evoca tranquilidad y paz', 22.99, 4, '/placeholder.svg?height=300&width=300', 40, 4.0, 15),
('Pluma Violeta', 'Pluma violeta con un toque místico y mágico para espacios especiales', 28.99, 5, '/placeholder.svg?height=300&width=300', 25, 5.0, 27),
('Pluma Verde Esmeralda', 'Pluma verde esmeralda de lujo, perfecta para ocasiones especiales', 35.99, 6, '/placeholder.svg?height=300&width=300', 20, 4.0, 12),
('Pluma Plateada', 'Pluma plateada con acabado metálico brillante', 29.99, 2, '/placeholder.svg?height=300&width=300', 35, 4.0, 20),
('Pluma Coral', 'Hermosa pluma en tono coral suave y cálido', 24.99, 3, '/placeholder.svg?height=300&width=300', 45, 5.0, 16),
('Pluma Turquesa', 'Pluma turquesa que evoca las aguas cristalinas del mar', 26.99, 4, '/placeholder.svg?height=300&width=300', 30, 4.0, 22)
ON CONFLICT DO NOTHING;
