import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qgzri4k2v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qgzri4k2v"/>`,
		"fallback": "qingicon:square-terminal",
	});
}

export default Component;
