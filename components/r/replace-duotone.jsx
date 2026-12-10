import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q53t-9bgi.css';
import '../../css/e/eq5u6szcg.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q53t-9bgi"/><path class="eq5u6szcg"/></g>`,
		"fallback": "pullo:replace-duotone",
	});
}

export default Component;
