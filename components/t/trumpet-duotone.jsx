import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p_78-xbit.css';
import '../../css/n/nbj4q4bst.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p_78-xbit"/><path class="nbj4q4bst"/></g>`,
		"fallback": "pullo:trumpet-duotone",
	});
}

export default Component;
