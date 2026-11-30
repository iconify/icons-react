import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g9l0c_b-g.css';
import '../../css/b/bgzkcnbxn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g9l0c_b-g"/><path class="bgzkcnbxn"/></g>`,
		"fallback": "kubai-duotone:laptop",
	});
}

export default Component;
