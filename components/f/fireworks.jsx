import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/knejsjb0m.css';
import '../../css/b/bbpoiundi.css';
import '../../css/w/wwyud0bzy.css';
import '../../css/d/dttxezn7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="13" x2="13" y1="7.25" y2="3"/><line x1="15.5" x2="19.75" y1="9.75" y2="9.75"/><line x1="13" x2="13" y1="12.25" y2="16.5"/><line x1="10.5" x2="6.25" y1="9.75" y2="9.75"/><line x1="14.94" x2="16.36" y1="7.81" y2="6.39"/><line x1="14.94" x2="16.36" y1="11.69" y2="13.11"/><line x1="11.06" x2="9.64" y1="11.69" y2="13.11"/><line x1="11.06" x2="9.64" y1="7.81" y2="6.39"/><circle class="knejsjb0m"/><circle class="bbpoiundi"/><circle class="wwyud0bzy"/><circle class="dttxezn7u"/><line x1="6" x2="6" y1="15" y2="20"/><line x1="3.5" x2="8.5" y1="17.5" y2="17.5"/></g>`,
		"fallback": "nodo:fireworks",
	});
}

export default Component;
