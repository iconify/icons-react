import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b751no0vs.css';
import '../../css/p/pthmisbbs.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="b751no0vs"/><path class="pthmisbbs"/></g>`,
		"fallback": "kubai-duotone:badge",
	});
}

export default Component;
