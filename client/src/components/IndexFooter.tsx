export const IndexFooter = () => {
  return (
    <footer
      id="footer"
      className="site-footer footer bg-[#861710] text-white py-8"
    >
      <div className="container flex flex-col md:flex-row justify-between mx-auto px-4">
        {/* Columna 1: Logo y datos */}
        <div className="w-full md:w-1/3 mb-6 md:mb-0 md:mr-6 flex flex-col">
          <div className="flex items-center mb-4">
        <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/09/Logo-para-el-favicon-e1599594676823.png"
          alt="CIP CD TACNA"
          width={70}
          height={70}
          className="mr-4 bg-white rounded-lg p-1"
        />
        <div>
          <p className="font-bold m-0">COLEGIO DE INGENIEROS DEL PERÚ</p>
          <p className="m-0">CONSEJO DEPARTAMENTAL DE TACNA</p>
        </div>
          </div>
          <table className="text-white text-sm flex-grow">
        <tbody>
          <tr>
            <td className="font-bold pr-2">Horario de atención</td>
            <td>
          Lunes a Viernes: 09:00 - 1:00 p. m. y 4:00 - 8:00 p. m.
          <br />
          Sábados: 09:00 - 12:00 m.
            </td>
          </tr>
          <tr>
            <td className="font-bold pr-2">Dirección</td>
            <td>Av. Manuel A. Odría N.º 1562</td>
          </tr>
          <tr>
            <td className="font-bold pr-2">Razón social</td>
            <td>
          COLEGIO DE INGENIEROS DEL PERÚ - CONSEJO DEPARTAMENTAL DE
          TACNA
            </td>
          </tr>
          <tr>
            <td className="font-bold pr-2">RUC</td>
            <td>20186791089</td>
          </tr>
        </tbody>
          </table>
        </div>

        {/* Columna 2: Directorio + Síguenos en */}
        <div className="w-full md:w-2/3 flex flex-col justify-between">
          <div>
        <div className="font-bold mb-2 text-base">Directorio:</div>
        <table className="text-white text-sm w-full table-auto">
          <thead>
            <tr>
          <th className="text-left font-bold pb-1">Nombre</th>
          <th className="text-left font-bold pb-1">Número</th>
          <th className="text-left font-bold pb-1">Correo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
          <td>Central</td>
          <td>(052) 411577</td>
          <td>mesadepartes@ciptacna.org.pe</td>
            </tr>
            <tr>
          <td>Secretaría</td>
          <td>972271967</td>
          <td>secretaria@ciptacna.org.pe</td>
            </tr>
            <tr>
          <td>Tesorería</td>
          <td>969320988</td>
          <td>tesoreria@ciptacna.org.pe</td>
            </tr>
            <tr>
          <td>Imagen</td>
          <td>974386443</td>
          <td>imagen@ciptacna.org.pe</td>
            </tr>
            <tr>
          <td>Informática</td>
          <td>993357934</td>
          <td>informatica@ciptacna.org.pe</td>
            </tr>
            <tr>
          <td>Administración</td>
          <td>956258884</td>
          <td>administracion@ciptacna.org.pe</td>
            </tr>
          </tbody>
        </table>
          </div>
          {/* Síguenos en debajo de Directorio */}
          <div className="mt-6 mx-auto">
        <div className="font-bold mb-2 text-base text-center">
          Síguenos en:
        </div>
        <div className="flex gap-3 flex-wrap mb-4 justify-center">
          <a
            href="https://es-la.facebook.com/tacna.cip/"
            target="_blank"
            rel="noopener noreferrer"
            title="Facebook"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/05/face.png"
          alt="Facebook"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
          <a
            href="https://www.youtube.com/channel/UCs2-fcTvAla8fijfka_72NQ"
            target="_blank"
            rel="noopener noreferrer"
            title="Youtube"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/05/youtube.png"
          alt="Youtube"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
          <a
            href="https://www.instagram.com/cip.cd.tacna/"
            target="_blank"
            rel="noopener noreferrer"
            title="Instagram"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/09/instagram_imagen.png"
          alt="Instagram"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
          <a
            href="https://x.com/CIP_CDTacna"
            target="_blank"
            rel="noopener noreferrer"
            title="Twitter"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/05/twitter.png"
          alt="Twitter"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
          <a
            href="http://www.ciptacna.org.pe/web/index.php/directorio-cip-cd-tacna/"
            target="_blank"
            rel="noopener noreferrer"
            title="Directorio"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/05/webmail.png"
          alt="Directorio"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
          <a
            href="https://goo.gl/maps/W9TfvF5KRfjByov38"
            target="_blank"
            rel="noopener noreferrer"
            title="Ubicación"
          >
            <img
          src="http://www.ciptacna.org.pe/web/wp-content/uploads/2020/05/location.png"
          alt="Ubicación"
          width={32}
          height={32}
          className="bg-white rounded-full p-1"
            />
          </a>
        </div>
          </div>
        </div>
      </div>

      <div className="text-center mt-6 text-sm text-white">
        Copyright © {new Date().getFullYear()} CIP CD Tacna. Todos los derechos
        reservados.
      </div>
    </footer>
  );
};
