
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max, //Importo el Max para poder usarlo en la validación del monto
} from 'class-validator';

export const MONTO_MAXIMO = 10000000; // creamos la constante MONTO_MAXIMO con el valor máximo permitido para el monto 

export class CreateGastoDto {
  @IsString()
  @IsNotEmpty()
  descripcion: string;

  @IsNumber()
  @IsPositive()
  @Max(MONTO_MAXIMO, {
    message: `El monto no puede ser mayor a $${MONTO_MAXIMO.toLocaleString('es-CO')}`, // mensaje de error personalizado si el monto supera el valor máximo
  })
  monto: number;

  @IsOptional()
  @IsDateString()
  fecha?: string;

  @IsInt()
  categoriaId: number;
}
