import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n56wtlbrp.css';
import '../../css/n/nh27yvbeu.css';
import '../../css/y/yy6dr2b9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n56wtlbrp"/><path class="nh27yvbeu wm-a"/><path class="yy6dr2b9g"/></g>`,
		"fallback": "withicons:elephant-duo",
	});
}

export default Component;
