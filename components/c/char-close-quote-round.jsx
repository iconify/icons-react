import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ue2rqgnyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ue2rqgnyo"/>`,
		"fallback": "qingicon:char-close-quote-round",
	});
}

export default Component;
