export default function LegalContent({activeLegalTab}) { return <div className="legal-body">
                {activeLegalTab === 'aviso' && (
                  <div role="tabpanel">
                    <h3>Aviso Legal y Condiciones de Uso</h3>
                    <p className="legal-intro">En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se exponen los datos identificativos de la empresa:</p>
                    <div className="legal-grid">
                      <div className="legal-card">
                        <strong>Denominación Social</strong>
                        <span>XTech Consultant SL (en constitución)</span>
                      </div>
                      <div className="legal-card">
                        <strong>NIF/CIF</strong>
                        <span>B-00000000</span>
                      </div>
                      <div className="legal-card">
                        <strong>Domicilio Social</strong>
                        <span>Plaza Circular, Murcia, España</span>
                      </div>
                      <div className="legal-card">
                        <strong>Email de Contacto</strong>
                        <span>xtechconsultantit@gmail.com</span>
                      </div>
                    </div>
                    <h4>1. Propiedad Intelectual e Industrial</h4>
                    <p>Todos los derechos de propiedad intelectual e industrial del contenido de este sitio web, incluyendo marcas, logotipos, código fuente, interfaces y diseños de software (como ClinicNova, KontAI, 4Stancias y StaySync), son titularidad exclusiva de XTech Consultant o de sus respectivos licenciantes. Queda prohibida cualquier reproducción o distribución sin autorización expresa.</p>
                    <h4>2. Limitación de Responsabilidad</h4>
                    <p>Este sitio web tiene carácter puramente informativo de los servicios y productos tecnológicos desarrollados por XTech. No nos hacemos responsables de las decisiones tomadas por el usuario basadas exclusivamente en la información aquí publicada, ni de posibles daños técnicos derivados del acceso a la web.</p>
                  </div>
                )}

                {activeLegalTab === 'privacidad' && (
                  <div role="tabpanel">
                    <h3>Política de Privacidad y Protección de Datos</h3>
                    <p className="legal-intro">De acuerdo con el Reglamento General de Protección de Datos (RGPD) de la UE y la Ley Orgánica 3/2018 (LOPDGDD), informamos de cómo tratamos tus datos personales:</p>
                    <div className="legal-list">
                      <div className="legal-list-item">
                        <div className="li-icon">1</div>
                        <div>
                          <h5>Responsable del Tratamiento</h5>
                          <p>XTech Consultant SL, con email: <strong>xtechconsultantit@gmail.com</strong>.</p>
                        </div>
                      </div>
                      <div className="legal-list-item">
                        <div className="li-icon">2</div>
                        <div>
                          <h5>Finalidad del Tratamiento</h5>
                          <p>Gestionar las consultas recibidas a través de nuestro formulario de contacto o email, programar llamadas de diagnóstico gratuitas y enviar propuestas de consultoría tecnológica.</p>
                        </div>
                      </div>
                      <div className="legal-list-item">
                        <div className="li-icon">3</div>
                        <div>
                          <h5>Legitimación</h5>
                          <p>Consentimiento explícito del usuario al enviarnos un correo electrónico o al interactuar con nuestros canales de contacto directos.</p>
                        </div>
                      </div>
                      <div className="legal-list-item">
                        <div className="li-icon">4</div>
                        <div>
                          <h5>Derechos del Usuario</h5>
                          <p>Puedes ejercer tus derechos de acceso, rectificación, supresión, limitación y oposición enviando un correo con copia de tu documento de identidad a <strong>xtechconsultantit@gmail.com</strong>.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeLegalTab === 'cookies' && (
                  <div role="tabpanel">
                    <h3>Política de Cookies</h3>
                    <p className="legal-intro">Este sitio web utiliza cookies para optimizar y analizar tu navegación. Una cookie es un pequeño archivo de texto que se almacena en tu navegador cuando visitas casi cualquier página web.</p>
                    <h4>¿Qué tipo de cookies utiliza este sitio?</h4>
                    <div className="legal-grid">
                      <div className="legal-card cookies-card">
                        <strong>Cookies Técnicas (Necesarias)</strong>
                        <p>Obligatorias para el correcto funcionamiento de la web, como guardar tu preferencia de consentimiento de cookies.</p>
                      </div>
                      <div className="legal-card cookies-card">
                        <strong>Cookies Analíticas (Opcionales)</strong>
                        <p>Nos permiten medir de forma anónima el número de visitas, velocidad del sitio y secciones más visitadas para mejorar el rendimiento técnico global.</p>
                      </div>
                    </div>
                    <h4>Gestión y Desactivación</h4>
                    <p>Puedes restringir, bloquear o borrar las cookies de cualquier sitio web utilizando la configuración de tu navegador. Si desactivas las cookies técnicas necesarias, es posible que el rendimiento o funciones básicas de la web se vean limitados.</p>
                    <p>Para revocar tu consentimiento o cambiar la configuración actual del sitio, puedes borrar los datos de navegación de este dominio.</p>
                  </div>
                )}

</div>; }
