import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nxx3e4bfz.css';
import '../../css/x/xgnrmybqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nxx3e4bfz"/><circle class="xgnrmybqd"/></g>`,
		"fallback": "nodo:moon-stars",
	});
}

export default Component;
