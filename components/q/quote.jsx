import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qwg5svjwr.css';
import '../../css/e/ez-i9blxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qwg5svjwr"/><path class="ez-i9blxg"/></g>`,
		"fallback": "matita:quote",
	});
}

export default Component;
