import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ip6jzppgi.css';
import '../../css/z/zvw1vie2k.css';
import '../../css/o/o-7z-tbda.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ip6jzppgi"/><path class="zvw1vie2k"/><path class="o-7z-tbda"/></g>`,
		"fallback": "fmicon:tree-outline",
	});
}

export default Component;
