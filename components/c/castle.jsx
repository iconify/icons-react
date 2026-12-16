import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/l/l4itingdf.css';
import '../../css/b/bfjkxpb_r.css';
import '../../css/j/j14ujfbcu.css';
import '../../css/v/vv62qxbmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="l4itingdf wm-k"/><path class="bfjkxpb_r wm-a"/><path class="j14ujfbcu wm-k"/><path class="vv62qxbmh"/></g>`,
		"fallback": "withicons-bauhaus:castle",
	});
}

export default Component;
