import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oerlwhe4s.css';
import '../../css/t/t7c0pu8wk.css';
import '../../css/o/o35wdkbgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oerlwhe4s"/><path class="t7c0pu8wk wm-a"/><path class="o35wdkbgb"/></g>`,
		"fallback": "withicons:fishing-rod-duo",
	});
}

export default Component;
