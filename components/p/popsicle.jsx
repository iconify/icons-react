import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/btkantbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="btkantbun"/><line x1="10" x2="10" y1="8.5" y2="14"/><line x1="14" x2="14" y1="8.5" y2="14"/></g>`,
		"fallback": "nodo:popsicle",
	});
}

export default Component;
