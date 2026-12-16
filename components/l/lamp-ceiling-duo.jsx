import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m0ejx4bcs.css';
import '../../css/w/wi4ith0nd.css';
import '../../css/h/h6_bi0bnd.css';
import '../../css/s/stvxzvfvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m0ejx4bcs"/><path class="wi4ith0nd wm-a"/><path class="h6_bi0bnd wm-a"/><path class="stvxzvfvb"/></g>`,
		"fallback": "withicons:lamp-ceiling-duo",
	});
}

export default Component;
