import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_fqhibhp.css';
import '../../css/q/q4y4c8bkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_fqhibhp"/><circle class="q4y4c8bkl"/></g>`,
		"fallback": "nodo:camera",
	});
}

export default Component;
