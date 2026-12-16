import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z2_qs6bpk.css';
import '../../css/d/d_nyynbnb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary z2_qs6bpk"/><path class="d_nyynbnb primary"/></g>`,
		"fallback": "iconaut:image-alt-text-duotone",
	});
}

export default Component;
