import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bza4rhecf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bza4rhecf"/>`,
		"fallback": "qingicon:circle-record",
	});
}

export default Component;
