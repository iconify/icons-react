import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/ki26v509w.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gt3qjab7j.css';
import '../../css/j/jilu9fbpb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ki26v509w secondary"/><g class="dt0cm9dhy primary"><path class="gt3qjab7j"/><path class="jilu9fbpb"/></g>`,
		"fallback": "iconaut:circuit-fuse-duo",
	});
}

export default Component;
