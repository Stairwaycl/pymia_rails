Rails.application.routes.draw do
  devise_for :users
  root to: "pages#home"
  get "about", to: "pages#about"
  get "blog", to: "pages#blog"
  get "contacto", to: "pages#contact", as: :contact
  get "pymia-os", to: "pages#pymia_os", as: :pymia_os

  # Herramientas & Simuladores B2B
  get "calculadora-ahorro-combustible", to: "pages#fuel_calculator", as: :fuel_calculator
  get "simulador-crecimiento-b2b", to: "pages#growth_simulator", as: :growth_simulator
  get "calculadora-inversion-ads", to: "pages#ads_calculator", as: :ads_calculator

  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker

  # Defines the root path route ("/")
  # root "posts#index"
end
