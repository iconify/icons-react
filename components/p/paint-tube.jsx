import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kl741l90m.css';
import '../../css/t/tdwpezbwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kl741l90m"/><path class="tdwpezbwh"/><line x1="6.914" x2="11.722" y1="12.278" y2="17.086"/></g>`,
		"fallback": "nodo:paint-tube",
	});
}

export default Component;
