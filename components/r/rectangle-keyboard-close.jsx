import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l6qd5obvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l6qd5obvd"/>`,
		"fallback": "qingicon:rectangle-keyboard-close",
	});
}

export default Component;
