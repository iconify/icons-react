import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s3jff5zrr.css';
import '../../css/e/exr3o9cqw.css';
import '../../css/j/j_hxqgh5l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s3jff5zrr wm-k"/><path class="exr3o9cqw wm-k"/><circle class="j_hxqgh5l wm-s"/></g>`,
		"fallback": "withicons:rakhi-solid",
	});
}

export default Component;
