import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/ve0v15bop.css';
import '../../css/k/kc86mhpsj.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ve0v15bop"/><path class="kc86mhpsj"/></g>`,
		"fallback": "pullo:globe-simple-clock-duotone",
	});
}

export default Component;
