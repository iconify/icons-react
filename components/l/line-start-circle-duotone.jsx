import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s7kiftt6r.css';
import '../../css/c/c2rdag06d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s7kiftt6r secondary"/><path class="c2rdag06d primary"/></g>`,
		"fallback": "iconaut:line-start-circle-duotone",
	});
}

export default Component;
