import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xfg8jzb3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xfg8jzb3q"/>`,
		"fallback": "kineticons:uikit-logo-filled",
	});
}

export default Component;
