import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qjfkqzupk.css';
import '../../css/t/t-w93kbtr.css';
import '../../css/t/td0toiihc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qjfkqzupk"/><path class="t-w93kbtr"/><path class="td0toiihc"/></g>`,
		"fallback": "matita:file-json",
	});
}

export default Component;
