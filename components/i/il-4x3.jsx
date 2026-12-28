import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/p/pfnxn5blb.css';
import '../../css/j/jgamnnbbz.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="pfnxn5blb"/><path class="jgamnnbbz"/>`,
		"fallback": "flag:il-4x3",
	});
}

export default Component;
