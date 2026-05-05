import './styles/index.css'

import type { App } from 'vue';
import Button from './components/Button/Button.vue';
import Collapse from './components/Collapse/Collapse.vue';
import CollapseItem from './components/Collapse/CollapseItem.vue';
import Dropdown from './components/Dropdown/Dropdown.vue';
import Form from './components/Form/Form.vue';
import FormItem from './components/Form/FormItem.vue';
import Icon from './components/Icon/Icon.vue';
import Input from './components/Input/Input.vue';
import createMessage from './components/Message/methods';
import Select from './components/Select/Select.vue';
import Switch from './components/Switch/Switch.vue';
import Tooltip from './components/Tooltip/Tooltip.vue';

const components = [Button, Collapse, CollapseItem, Dropdown, Form, FormItem, Icon, Input, Select, Switch, Tooltip];

const install = (app: App) => {
  components.forEach((component) => {
    app.component(component.name!, component);
  });
};

export { Button, Collapse, CollapseItem, Dropdown, Form, FormItem, Icon, Input, createMessage, Select, Switch, Tooltip };
export default {
  install
};