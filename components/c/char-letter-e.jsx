import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wdt_wvb9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wdt_wvb9i"/>`,
		"fallback": "qingicon:char-letter-e",
	});
}

export default Component;
