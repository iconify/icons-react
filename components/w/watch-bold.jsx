import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cgcbw4b4n.css';
import '../../css/o/o3lghfbas.css';
import '../../css/b/bqxdj6bhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cgcbw4b4n"/><path class="o3lghfbas"/><path class="bqxdj6bhi"/></g>`,
		"fallback": "fmicon:watch-bold",
	});
}

export default Component;
