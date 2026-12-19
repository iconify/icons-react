import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cp0-_mc1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cp0-_mc1k"/>`,
		"fallback": "qingicon:cigarette-diagonal",
	});
}

export default Component;
