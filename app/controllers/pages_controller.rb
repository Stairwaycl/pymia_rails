class PagesController < ApplicationController
  skip_before_action :authenticate_user!,
                     only: %i[home about blog fuel_calculator growth_simulator ads_calculator contact pymia_os]

  def home
  end

  def about
  end

  def blog
  end

  def fuel_calculator
  end

  def growth_simulator
  end

  def ads_calculator
  end

  def contact
  end

  def pymia_os
  end
end
