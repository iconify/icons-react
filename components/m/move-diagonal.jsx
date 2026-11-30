import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wtp39sb4e.css';
import '../../css/u/urgbaxu0s.css';
import '../../css/w/wvha8hh3o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wtp39sb4e"/><path class="urgbaxu0s"/><path class="wvha8hh3o"/></g>`,
		"fallback": "kineticons:move-diagonal",
	});
}

export default Component;
