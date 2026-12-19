import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/l2day8umn.css';
import '../../css/y/yz51qub2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="l2day8umn"/><path class="yz51qub2w"/></g>`,
		"fallback": "fmicon:video-octagon-outline",
	});
}

export default Component;
