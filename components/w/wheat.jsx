import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yr34h6fnm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k yr34h6fnm"/>`,
		"fallback": "withicons:wheat",
	});
}

export default Component;
