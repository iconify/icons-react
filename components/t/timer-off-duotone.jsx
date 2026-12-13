import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sdci59bog.css';
import '../../css/b/bfjyw1bdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sdci59bog secondary"/><path class="bfjyw1bdy primary"/></g>`,
		"fallback": "iconaut:timer-off-duotone",
	});
}

export default Component;
