import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/ttreygbsg.css';
import '../../css/v/vakh37eby.css';
import '../../css/c/c3wgojkty.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ttreygbsg"/><path class="vakh37eby wm-a"/><path class="c3wgojkty wm-s"/></g>`,
		"fallback": "withicons:clock-plus",
	});
}

export default Component;
