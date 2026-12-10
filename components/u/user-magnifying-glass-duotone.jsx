import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x507mczyr.css';
import '../../css/d/dn6iuhb9v.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x507mczyr"/><path class="dn6iuhb9v"/></g>`,
		"fallback": "pullo:user-magnifying-glass-duotone",
	});
}

export default Component;
