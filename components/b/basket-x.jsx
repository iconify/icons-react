import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/ta0tjobdr.css';
import '../../css/r/rzpg6dbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ta0tjobdr"/><line x1="9.75" x2="9.75" y1="13.5" y2="17"/><path class="rzpg6dbgo"/></g>`,
		"fallback": "nodo:basket-x",
	});
}

export default Component;
