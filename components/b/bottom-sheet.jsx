import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y21_eht4d.css';
import '../../css/o/o__9wgbni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y21_eht4d"/><path class="o__9wgbni"/><line x1="10.5" x2="13.5" y1="15.75" y2="15.75"/></g>`,
		"fallback": "nodo:bottom-sheet",
	});
}

export default Component;
