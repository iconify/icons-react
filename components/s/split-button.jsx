import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/w-u1ikbnw.css';
import '../../css/e/erdn33b8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="w-u1ikbnw"/><line x1="13.5" x2="13.5" y1="7" y2="17"/><line x1="6" x2="10" y1="12" y2="12"/><path class="erdn33b8a"/></g>`,
		"fallback": "nodo:split-button",
	});
}

export default Component;
