import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bxnzmio4w.css';
import '../../css/o/o-0q0nt9r.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bxnzmio4w"/><path class="o-0q0nt9r"/></g>`,
		"fallback": "pullo:saxophone-duotone",
	});
}

export default Component;
