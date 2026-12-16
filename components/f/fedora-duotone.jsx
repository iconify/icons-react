import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t9ipfubnc.css';
import '../../css/x/xkbqorb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary t9ipfubnc"/><path class="primary xkbqorb3v"/></g>`,
		"fallback": "iconaut:fedora-duotone",
	});
}

export default Component;
