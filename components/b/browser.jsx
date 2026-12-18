import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dojni1e9r.css';
import '../../css/w/w5t4udb6q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dojni1e9r"/><line x1="2.5" x2="21.5" y1="9.5" y2="9.5"/><circle class="w5t4udb6q"/><line x1="9.75" x2="18" y1="6.5" y2="6.5"/></g>`,
		"fallback": "nodo:browser",
	});
}

export default Component;
