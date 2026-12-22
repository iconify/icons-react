import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/trnnxubtx.css';
import '../../css/i/iaav6k4zk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="trnnxubtx"/><path class="iaav6k4zk"/></g>`,
		"fallback": "matita:circle-play",
	});
}

export default Component;
