import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z_uxiob_o.css';
import '../../css/l/lzk98kb8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary z_uxiob_o"/><path class="lzk98kb8z primary"/></g>`,
		"fallback": "iconaut:filter-check-duotone",
	});
}

export default Component;
