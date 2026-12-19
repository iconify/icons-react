import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a3o3yz2ud.css';
import '../../css/y/y61h3xb7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a3o3yz2ud"/><path class="y61h3xb7k"/></g>`,
		"fallback": "fmicon:buildings-bold",
	});
}

export default Component;
