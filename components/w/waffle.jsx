import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bsljkie9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bsljkie9s"/><line x1="9.5" x2="9.5" y1="4.52" y2="19.48"/><line x1="4.52" x2="19.48" y1="9.5" y2="9.5"/><line x1="14.5" x2="14.5" y1="4.52" y2="19.48"/><line x1="4.52" x2="19.48" y1="14.5" y2="14.5"/></g>`,
		"fallback": "nodo:waffle",
	});
}

export default Component;
