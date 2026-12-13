import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pi7iizbfw.css';
import '../../css/x/xgamuhyoh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pi7iizbfw secondary"/><path class="primary xgamuhyoh"/>`,
		"fallback": "iconaut:vimeo-duo",
	});
}

export default Component;
