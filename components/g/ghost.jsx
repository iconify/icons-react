import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kbewehb9v.css';
import '../../css/u/ubb2nob6a.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="kbewehb9v"/><path transform="translate(-.664 -.664)scale(1.083)" class="ubb2nob6a"/></g>`,
		"fallback": "kubai-duotone:ghost",
	});
}

export default Component;
