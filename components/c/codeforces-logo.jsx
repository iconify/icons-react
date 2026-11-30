import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jz1a87z9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jz1a87z9n"/>`,
		"fallback": "kineticons:codeforces-logo",
	});
}

export default Component;
