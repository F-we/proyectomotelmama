/**
 * Controlador para la gestión de Reservas.
 * Define la lógica de negocio para las operaciones CRUD.
 */
const Reserva = require('../models/Reserva'); // Importamos el modelo Reserva

// 1. Crear una nueva reserva
exports.createReserva = async (req, res) => {
    // El ID del usuario autenticado viene del middleware 'protect'
    const usuarioId = req.user.id; 
    
    // Desestructurar los datos de la reserva del cuerpo de la solicitud
    const { 
        nombreCliente, 
        telefonoCliente, 
        tipoHabitacion, 
        fechaIngreso, 
        horaIngreso, 
        duracionHoras, 
        precioTotal 
    } = req.body;

    try {
        const nuevaReserva = await Reserva.create({
            usuarioId,
            nombreCliente,
            telefonoCliente,
            tipoHabitacion,
            fechaIngreso,
            horaIngreso,
            duracionHoras,
            precioTotal,
            estado: 'Pendiente' // Estado inicial
        });

        res.status(201).json({
            message: "Reserva creada con éxito.",
            reserva: nuevaReserva
        });

    } catch (error) {
        console.error("Error al crear la reserva:", error);
        res.status(500).json({ message: 'Error en el servidor al crear la reserva.' });
    }
};

// 2. Obtener todas las reservas
exports.getReservas = async (req, res) => {
    try {
        const reservas = await Reserva.findAll();
        res.status(200).json(reservas);
    } catch (error) {
        console.error("Error al obtener reservas:", error);
        res.status(500).json({ message: 'Error en el servidor al obtener las reservas.' });
    }
};

// 3. Obtener reserva por ID
exports.getReservaById = async (req, res) => {
    try {
        const reserva = await Reserva.findByPk(req.params.id);

        if (!reserva) {
            return res.status(404).json({ message: 'Reserva no encontrada.' });
        }

        res.status(200).json(reserva);
    } catch (error) {
        console.error("Error al obtener reserva por ID:", error);
        res.status(500).json({ message: 'Error en el servidor.' });
    }
};

// 4. Actualizar una reserva
exports.updateReserva = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    try {
        const [updatedRows] = await Reserva.update(updateData, {
            where: { id },
            // Sequelize retorna las filas actualizadas
        });

        if (updatedRows === 0) {
            return res.status(404).json({ message: 'Reserva no encontrada o sin cambios.' });
        }

        const reservaActualizada = await Reserva.findByPk(id);
        res.status(200).json({
            message: 'Reserva actualizada con éxito.',
            reserva: reservaActualizada
        });

    } catch (error) {
        console.error("Error al actualizar la reserva:", error);
        res.status(500).json({ message: 'Error en el servidor al actualizar la reserva.' });
    }
};

// 5. Eliminar una reserva
exports.deleteReserva = async (req, res) => {
    const { id } = req.params;

    try {
        const deletedRows = await Reserva.destroy({
            where: { id }
        });

        if (deletedRows === 0) {
            return res.status(404).json({ message: 'Reserva no encontrada.' });
        }

        res.status(200).json({ message: `Reserva con ID ${id} eliminada con éxito.` });

    } catch (error) {
        console.error("Error al eliminar la reserva:", error);
        res.status(500).json({ message: 'Error en el servidor al eliminar la reserva.' });
    }
};
