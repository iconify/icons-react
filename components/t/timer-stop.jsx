import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ilj16jbuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ilj16jbuv"/>`,
		"fallback": "qingicon:timer-stop",
	});
}

export default Component;
