import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/emkd6ebry.css';
import '../../css/h/hw2-hcr8w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="emkd6ebry"/><line x1="7" x2="7" y1="12.5" y2="17.25"/><path class="hw2-hcr8w"/><line x1="12.5" x2="14.5" y1="16.75" y2="16.75"/></g>`,
		"fallback": "nodo:wind-chill",
	});
}

export default Component;
