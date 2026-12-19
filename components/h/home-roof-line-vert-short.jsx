import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fwk7h6bwr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fwk7h6bwr"/>`,
		"fallback": "qingicon:home-roof-line-vert-short",
	});
}

export default Component;
