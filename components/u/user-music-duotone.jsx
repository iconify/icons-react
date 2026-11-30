import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r3lhlccyu.css';
import '../../css/o/o3vqv6bja.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r3lhlccyu secondary"/><path class="o3vqv6bja primary"/></g>`,
		"fallback": "iconaut:user-music-duotone",
	});
}

export default Component;
