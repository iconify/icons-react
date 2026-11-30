import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v5w2zs4cj.css';
import '../../css/m/mun-thcti.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="v5w2zs4cj"/><path class="mun-thcti"/></g>`,
		"fallback": "kubai-duotone:avocado",
	});
}

export default Component;
