import React from 'react';
import {
  Layout,
  Row,
  Col,
  Menu,
  Typography,
  Card,
  Table,
  Form,
  Input,
  DatePicker,
  Radio,
  Select,
  Checkbox,
  Button,
  Grid,
  Space,
  message
} from 'antd';
import './styles.css';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph, Text } = Typography;
const { useBreakpoint } = Grid;

const tableColumns = [
  { title: '№', dataIndex: 'key', key: 'key', width: 55 },
  { title: 'Имя', dataIndex: 'name', key: 'name' },
  { title: 'Предмет', dataIndex: 'subject', key: 'subject' },
  { title: 'Оценка', dataIndex: 'grade', key: 'grade', width: 90 }
];

const tableData = [
  { key: '1', name: 'Андрей', subject: 'HTML', grade: 5 },
  { key: '2', name: 'Иван', subject: 'CSS', grade: 4 },
  { key: '3', name: 'Мария', subject: 'HTML', grade: 5 },
  { key: '4', name: 'Елена', subject: 'CSS', grade: 4 },
  { key: '5', name: 'Сергей', subject: 'JavaScript', grade: 5 },
  { key: '6', name: 'Итоговая оценка группы', subject: '', grade: '4.6' }
];

const languageOptions = [
  'Pascal', 'C', 'C++', 'JavaScript', 'PHP', 'Python', 'Java',
  'Haskell', 'Clojure', 'Prolog', 'Scala'
].map((language) => ({ label: language, value: language }));

function App() {
  const screens = useBreakpoint();
  const isDesktop = Boolean(screens.md);

  const menuItems = [
    { key: 'links', label: <a href="#links">Список гиперссылок</a> },
    { key: 'table', label: <a href="#table">Таблица</a> },
    { key: 'form', label: <a href="#form">Форма</a> }
  ];

  const onFinish = () => {
    message.success('Форма заполнена. Для реальной отправки нужен сервер.');
  };

  return (
    <Layout className="site-layout">
      <Header className="site-header">
        <Row align="middle" justify="space-between" gutter={[16, 12]} className="header-row">
          <Col xs={24} md={10}>
            <Space size="middle" align="center" className="brand">
              <div className="logo">Лого</div>
              <Title level={3} className="site-title">Мой учебный сайт</Title>
            </Space>
          </Col>
          <Col xs={24} md={14}>
            <nav aria-label="Главное меню">
              <Menu
                className="site-menu"
                mode={isDesktop ? 'horizontal' : 'vertical'}
                items={menuItems}
                selectable={false}
                disabledOverflow
              />
            </nav>
          </Col>
        </Row>
      </Header>

      <Content className="page-content">
        <div className="content-container">
          <Row gutter={[16, 16]}>
            {/* На телефоне таблица отображается первой, на широком экране — после ссылок. */}
            <Col xs={{ span: 24, order: 1 }} md={{ span: 24, order: 2 }} id="table">
              <Card title="Таблица" className="content-card">
                <Table
                  columns={tableColumns}
                  dataSource={tableData}
                  pagination={false}
                  bordered
                  size="middle"
                  scroll={{ x: 420 }}
                  rowClassName={(_, index) => index % 2 === 0 ? 'odd-row' : 'even-row'}
                  summary={(pageData) => {
                    const total = pageData.find((item) => item.key === '6');
                    return total ? null : null;
                  }}
                />
              </Card>
            </Col>

            <Col xs={{ span: 24, order: 2 }} md={{ span: 24, order: 1 }} id="links">
              <Card title="Список гиперссылок" className="content-card">
                <ol className="link-list">
                  <li><a href="http://kubsu.ru">Главная страница КУБГУ (HTTP)</a></li>
                  <li><a href="https://kubsu.ru">Главная страница КУБГУ (HTTPS)</a></li>
                  <li>
                    <a href="https://kubsu.ru">
                      <img
                        src="https://kubsu.ru/sites/default/files/logo.png"
                        alt="Логотип КУБГУ"
                        width="150"
                        className="kubsu-logo"
                      />
                    </a>
                  </li>
                  <li><a href="/about.html">Внутренняя страница сайта</a></li>
                  <li><a href="/">Главная страница сайта</a></li>
                  <li><a href="#form">Перейти к форме</a></li>
                  <li><a href="/search?name=Ivan&amp;age=20&amp;city=Krasnodar">Ссылка с тремя параметрами</a></li>
                  <li><a href="/page?id=123">Страница с параметром id</a></li>
                  <li><a href="page.html">Страница в текущем каталоге</a></li>
                  <li><a href="about/page.html">Страница в каталоге about</a></li>
                  <li><a href="../page.html">Страница уровнем выше</a></li>
                  <li><a href="../../page.html">Страница двумя уровнями выше</a></li>
                  <li>
                    Узнать больше об университете можно на{' '}
                    <a href="https://kubsu.ru">
                      официальном сайте Кубанского государственного университета
                    </a>.
                  </li>
                  <li><a href="https://developer.mozilla.org/ru/docs/Web/HTML#ссылки">Раздел о ссылках на MDN</a></li>
                  <li>
                    <Paragraph>КубГУ и Википедия:</Paragraph>
                    <div className="image-map-fallback">
                      <a href="https://kubsu.ru/" target="_blank" rel="noreferrer">Перейти на сайт КубГУ</a>
                      <span aria-hidden="true"> · </span>
                      <a href="https://ru.wikipedia.org/" target="_blank" rel="noreferrer">Перейти в Википедию</a>
                    </div>
                    <Text type="secondary">
                      Для интерактивной карты изображений добавьте исходный файл images.png в папку public и используйте map/area из задания 2.
                    </Text>
                  </li>
                  <li><a href="">Ссылка с пустым href</a></li>
                  <li><a>Ссылка без href</a></li>
                  <li><a href="https://example.com" rel="nofollow">Ссылка с rel="nofollow"</a></li>
                  <li><a href="https://example.com" rel="noindex">Ссылка с rel="noindex"</a></li>
                  <li>
                    <Paragraph>Нумерованный список ссылок с подсказками title:</Paragraph>
                    <ol>
                      <li><a href="https://kubsu.ru" title="Официальный сайт Кубанского государственного университета">Сайт КУБГУ</a></li>
                      <li><a href="https://developer.mozilla.org" title="Справочник по HTML, CSS и JavaScript">MDN Web Docs</a></li>
                      <li><a href="https://html.spec.whatwg.org/" title="Официальная спецификация HTML">Спецификация HTML</a></li>
                    </ol>
                  </li>
                  <li><a href="ftp://username:password@ftp.example.com/file.txt">Файл на FTP-сервере</a></li>
                </ol>
              </Card>
            </Col>

            <Col xs={{ span: 24, order: 3 }} md={{ span: 24, order: 3 }} id="form">
              <Card title="Форма" className="content-card">
                <Form
                  layout="vertical"
                  onFinish={onFinish}
                  requiredMark
                  className="contact-form"
                >
                  <Form.Item label="ФИО" name="fullname" rules={[{ required: true, message: 'Введите ФИО' }]}>
                    <Input placeholder="Введите ФИО" />
                  </Form.Item>

                  <Form.Item
                    label="Телефон"
                    name="phone"
                    rules={[{ required: true, message: 'Введите номер телефона' }]}
                  >
                    <Input type="tel" placeholder="+7 (999) 123-45-67" />
                  </Form.Item>

                  <Form.Item
                    label="E-mail"
                    name="email"
                    rules={[
                      { required: true, message: 'Введите e-mail' },
                      { type: 'email', message: 'Введите корректный e-mail' }
                    ]}
                  >
                    <Input type="email" placeholder="example@mail.ru" />
                  </Form.Item>

                  <Form.Item label="Дата рождения" name="birthdate" rules={[{ required: true, message: 'Выберите дату рождения' }]}>
                    <DatePicker className="full-width" format="DD.MM.YYYY" placeholder="Выберите дату" />
                  </Form.Item>

                  <Form.Item label="Пол" name="gender" rules={[{ required: true, message: 'Выберите пол' }]}>
                    <Radio.Group>
                      <Radio value="male">Мужской</Radio>
                      <Radio value="female">Женский</Radio>
                    </Radio.Group>
                  </Form.Item>

                  <Form.Item
                    label="Любимый язык программирования"
                    name="languages"
                    rules={[{ required: true, message: 'Выберите хотя бы один язык' }]}
                  >
                    <Select
                      mode="multiple"
                      allowClear
                      options={languageOptions}
                      placeholder="Выберите языки"
                    />
                  </Form.Item>

                  <Form.Item label="Биография" name="biography">
                    <Input.TextArea rows={5} placeholder="Расскажите о себе..." />
                  </Form.Item>

                  <Form.Item
                    name="contract"
                    valuePropName="checked"
                    rules={[{
                      validator: (_, value) => value
                        ? Promise.resolve()
                        : Promise.reject(new Error('Необходимо подтвердить ознакомление с контрактом'))
                    }]}
                  >
                    <Checkbox>С контрактом ознакомлен(а)</Checkbox>
                  </Form.Item>

                  <Form.Item>
                    <Button type="primary" htmlType="submit">Сохранить</Button>
                  </Form.Item>
                </Form>
              </Card>
            </Col>
          </Row>
        </div>
      </Content>

      <Footer className="site-footer">
        <div className="footer-container">(c) Селецкий Андрей</div>
      </Footer>
    </Layout>
  );
}

export default App;
