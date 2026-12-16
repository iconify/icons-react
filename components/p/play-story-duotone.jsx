import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gp_zfob3k.css';
import '../../css/g/gcaydlxnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gp_zfob3k secondary"/><path class="gcaydlxnn primary"/></g>`,
		"fallback": "iconaut:play-story-duotone",
	});
}

export default Component;
