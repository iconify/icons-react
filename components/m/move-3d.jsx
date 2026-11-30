import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yedtu3oav.css';
import '../../css/a/aqnz0ccrt.css';
import '../../css/p/pjilptboh.css';
import '../../css/t/t_9he3b8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yedtu3oav"/><path class="aqnz0ccrt"/><path class="pjilptboh"/><path class="t_9he3b8t"/></g>`,
		"fallback": "kineticons:move-3d",
	});
}

export default Component;
