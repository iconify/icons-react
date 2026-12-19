import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/l-y09ccgx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="l-y09ccgx"/>`,
		"fallback": "qingicon:circle-pause",
	});
}

export default Component;
