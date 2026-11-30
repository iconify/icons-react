import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h3ssz4brz.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/n/nesecns4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h3ssz4brz"/><path class="iphwh6h1s"/><path class="nesecns4q"/></g>`,
		"fallback": "kubai-line:more-horizontal",
	});
}

export default Component;
