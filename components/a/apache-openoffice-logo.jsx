import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/c-s1wrs7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="c-s1wrs7x"/>`,
		"fallback": "kineticons:apache-openoffice-logo",
	});
}

export default Component;
