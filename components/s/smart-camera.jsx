import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ozutp5bya.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ozutp5bya"/>`,
		"fallback": "cbi:smart-camera",
	});
}

export default Component;
