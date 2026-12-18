import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/n/nv9so-r7v.css';
import '../../css/n/n8lqkzesy.css';
import '../../css/s/s352ibbjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="nv9so-r7v"/><path class="n8lqkzesy"/></g><path class="s352ibbjl"/>`,
		"fallback": "pikaicons:layout-grid-stack-down-duo-stroke",
	});
}

export default Component;
