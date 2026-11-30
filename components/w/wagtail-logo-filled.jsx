import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rsb8hxbtn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rsb8hxbtn"/>`,
		"fallback": "kineticons:wagtail-logo-filled",
	});
}

export default Component;
