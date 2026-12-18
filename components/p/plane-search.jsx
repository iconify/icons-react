import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/conywzbdu.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="conywzbdu"/><path class="mieitetne"/></g>`,
		"fallback": "nodo:plane-search",
	});
}

export default Component;
