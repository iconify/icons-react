import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sxeykp82u.css';
import '../../css/p/poprnnb2d.css';
import '../../css/k/k28o6gb4l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="sxeykp82u"/><path class="poprnnb2d"/><path class="k28o6gb4l"/></g>`,
		"fallback": "fmicon:tag-cross-outline",
	});
}

export default Component;
