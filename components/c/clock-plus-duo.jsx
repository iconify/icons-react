import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k8md8659l.css';
import '../../css/c/c3wgojkty.css';
import '../../css/t/ttreygbsg.css';
import '../../css/v/vakh37eby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k8md8659l"/><path class="c3wgojkty wm-s"/><path class="ttreygbsg"/><path class="vakh37eby wm-a"/></g>`,
		"fallback": "withicons:clock-plus-duo",
	});
}

export default Component;
