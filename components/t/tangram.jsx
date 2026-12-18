import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ysnrr8bfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ysnrr8bfy"/><line x1="4.34" x2="16.38" y1="4.34" y2="16.38"/><line x1="19.66" x2="12" y1="4.34" y2="12"/><line x1="4.34" x2="12" y1="19.66" y2="12"/><line x1="12" x2="20.75" y1="20.75" y2="12"/><line x1="16.38" x2="20.75" y1="7.63" y2="12"/><line x1="7.63" x2="16.38" y1="16.38" y2="16.38"/></g>`,
		"fallback": "nodo:tangram",
	});
}

export default Component;
