import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f62kriesl.css';
import '../../css/n/n5lz0xbfi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f62kriesl"/><line x1="7" x2="7" y1="8" y2="17.25"/><circle class="n5lz0xbfi"/><line x1="16" x2="16" y1="3.75" y2="2.75"/><line x1="19.01" x2="19.71" y1="4.99" y2="4.29"/><line x1="20.25" x2="21.25" y1="8" y2="8"/><line x1="19.01" x2="19.71" y1="11.01" y2="11.71"/><line x1="16" x2="16" y1="12.25" y2="13.25"/><line x1="12.99" x2="12.29" y1="11.01" y2="11.71"/><line x1="12.99" x2="12.29" y1="4.99" y2="4.29"/></g>`,
		"fallback": "nodo:thermometer-sun",
	});
}

export default Component;
