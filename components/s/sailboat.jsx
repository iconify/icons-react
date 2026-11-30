import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jjwlivb0y.css';
import '../../css/q/qwt1odbwh.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="jjwlivb0y"/><path transform="translate(-.664 -.664)scale(1.083)" class="qwt1odbwh"/></g>`,
		"fallback": "kubai-duotone:sailboat",
	});
}

export default Component;
