import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h6qwt7bit.css';
import '../../css/a/a7bh-152p.css';
import '../../css/b/bgm-umbyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="h6qwt7bit wm-a"/><path class="a7bh-152p"/><path class="bgm-umbyn wm-a"/></g>`,
		"fallback": "withicons:drafting-compass",
	});
}

export default Component;
