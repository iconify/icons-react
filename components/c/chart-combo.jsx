import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/o/ol5rh_r3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw36_6mco"/><line x1="8.5" x2="8.5" y1="16.5" y2="13.5"/><line x1="13" x2="13" y1="16.5" y2="12"/><line x1="17.5" x2="17.5" y1="16.5" y2="10.5"/><path class="ol5rh_r3u"/></g>`,
		"fallback": "nodo:chart-combo",
	});
}

export default Component;
