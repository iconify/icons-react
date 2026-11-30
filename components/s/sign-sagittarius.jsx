import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vfw6l007e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vfw6l007e"/>`,
		"fallback": "esoteric:sign-sagittarius",
	});
}

export default Component;
