import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/ztre-jblr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ztre-jblr"/>`,
		"fallback": "cbi:eufycam-2c",
	});
}

export default Component;
