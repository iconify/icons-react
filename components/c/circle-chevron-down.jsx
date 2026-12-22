import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mst49bb8k.css';
import '../../css/z/zy4go7bfy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mst49bb8k"/><path class="zy4go7bfy"/></g>`,
		"fallback": "matita:circle-chevron-down",
	});
}

export default Component;
