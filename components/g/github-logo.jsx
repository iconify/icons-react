import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/okg-_wbjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="okg-_wbjd"/>`,
		"fallback": "kineticons:github-logo",
	});
}

export default Component;
