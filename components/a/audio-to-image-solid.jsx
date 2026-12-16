import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wfur85a4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wfur85a4z"/>`,
		"fallback": "iconaut:audio-to-image-solid",
	});
}

export default Component;
