import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/p/pfpt48slt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><circle class="pfpt48slt"/><line x1="3.88" x2="20.12" y1="3.88" y2="20.12"/><line x1="20.12" x2="3.88" y1="3.88" y2="20.12"/></g>`,
		"fallback": "nodo:icon-grid",
	});
}

export default Component;
