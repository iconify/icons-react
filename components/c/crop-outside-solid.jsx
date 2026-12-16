import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bl5ipfbef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bl5ipfbef"/>`,
		"fallback": "iconaut:crop-outside-solid",
	});
}

export default Component;
