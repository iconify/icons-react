import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a432h-6zq.css';
import '../../css/f/fg1rodbzy.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path transform="translate(-.664 -.664)scale(1.083)" class="a432h-6zq"/><path transform="translate(-.664 -.664)scale(1.083)" class="fg1rodbzy"/></g>`,
		"fallback": "kubai-duotone:rolling-pin",
	});
}

export default Component;
