import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j6t34cbcg.css';
import '../../css/x/xxwi09z6z.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j6t34cbcg"/><path class="xxwi09z6z"/></g>`,
		"fallback": "pullo:route-duotone",
	});
}

export default Component;
