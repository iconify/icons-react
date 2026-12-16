import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fmq30xb4y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fmq30xb4y"/>`,
		"fallback": "uit:social-media-logo",
	});
}

export default Component;
