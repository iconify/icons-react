import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/c/cl5xc3tem.css';
import '../../css/r/r0-t1lmjx.css';
import '../../css/f/f15ji_bfs.css';
import '../../css/w/wbggg5b7b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="cl5xc3tem wm-shadow"/><path class="r0-t1lmjx"/><path class="f15ji_bfs"/><path class="wbggg5b7b"/></g>`,
		"fallback": "withicons-retro:book-heart",
	});
}

export default Component;
