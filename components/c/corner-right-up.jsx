import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/b_7p8472u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="b_7p8472u"/>`,
		"fallback": "kubai-line:corner-right-up",
	});
}

export default Component;
