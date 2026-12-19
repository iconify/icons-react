import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q9x_0dbis.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q9x_0dbis"/>`,
		"fallback": "qingicon:mic-2",
	});
}

export default Component;
