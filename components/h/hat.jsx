import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5uj_sbyo.css';
import '../../css/t/tmfixcwcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u5uj_sbyo"/><path class="tmfixcwcc"/><line x1="7" x2="17" y1="11.75" y2="11.75"/></g>`,
		"fallback": "nodo:hat",
	});
}

export default Component;
