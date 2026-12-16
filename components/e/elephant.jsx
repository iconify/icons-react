import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yy6dr2b9g.css';
import '../../css/n/nh27yvbeu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="yy6dr2b9g"/><path class="nh27yvbeu wm-a"/></g>`,
		"fallback": "withicons:elephant",
	});
}

export default Component;
