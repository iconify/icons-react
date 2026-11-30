import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n0de2hb0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n0de2hb0y"/>`,
		"fallback": "kineticons:cncf-logo-filled",
	});
}

export default Component;
