import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dtpwnptwc.css';
import '../../css/z/z5soo203s.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="dtpwnptwc"/><path transform="translate(-.664 -.664)scale(1.083)" class="z5soo203s"/></g>`,
		"fallback": "kubai-duotone:grid",
	});
}

export default Component;
