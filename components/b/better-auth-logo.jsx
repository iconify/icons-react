import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lge6-_3ha.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lge6-_3ha"/>`,
		"fallback": "kineticons:better-auth-logo",
	});
}

export default Component;
