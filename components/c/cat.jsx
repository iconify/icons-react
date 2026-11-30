import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/of9r-s1gn.css';
import '../../css/t/tvbn_xjuc.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="of9r-s1gn"/><path transform="translate(-.664 -.664)scale(1.083)" class="tvbn_xjuc"/></g>`,
		"fallback": "kubai-duotone:cat",
	});
}

export default Component;
