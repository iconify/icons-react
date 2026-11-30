import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bre_0fq7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bre_0fq7u"/>`,
		"fallback": "kineticons:backbonejs-logo-filled",
	});
}

export default Component;
