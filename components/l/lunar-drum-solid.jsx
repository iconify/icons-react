import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fy1hcdcoz.css';
import '../../css/f/f1i6vv6jb.css';
import '../../css/y/yq9dcnvqc.css';
import '../../css/z/z1xd2qbug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><ellipse class="fy1hcdcoz wm-k"/><path class="f1i6vv6jb wm-k"/><path class="wm-a yq9dcnvqc"/><circle class="wm-a z1xd2qbug"/></g>`,
		"fallback": "withicons:lunar-drum-solid",
	});
}

export default Component;
