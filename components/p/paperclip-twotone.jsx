import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ig2evkbii.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ig2evkbii"/>`,
		"fallback": "fmicon:paperclip-twotone",
	});
}

export default Component;
