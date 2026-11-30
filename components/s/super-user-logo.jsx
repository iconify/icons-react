import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dy9jgz9at.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dy9jgz9at"/>`,
		"fallback": "kineticons:super-user-logo",
	});
}

export default Component;
