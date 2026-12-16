import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tktyx0bog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tktyx0bog"/>`,
		"fallback": "meteor-icons:trending-down",
	});
}

export default Component;
