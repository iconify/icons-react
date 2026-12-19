import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g435s8bon.css';
import '../../css/a/arzf6c7nq.css';
import '../../css/a/ar7ia8bqh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="g435s8bon"/><path class="arzf6c7nq"/><path class="ar7ia8bqh"/></g>`,
		"fallback": "fmicon:main-component-outline",
	});
}

export default Component;
