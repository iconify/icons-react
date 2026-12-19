import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rno2ddcgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rno2ddcgo"/>`,
		"fallback": "qingicon:media-service",
	});
}

export default Component;
