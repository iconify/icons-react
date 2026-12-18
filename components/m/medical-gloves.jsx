import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kkq-y36-i.css';
import '../../css/f/f8srk9bdu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kkq-y36-i"/><rect class="f8srk9bdu"/></g>`,
		"fallback": "nodo:medical-gloves",
	});
}

export default Component;
