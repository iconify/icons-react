import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/ygnu6ibgb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ygnu6ibgb"/>`,
		"fallback": "kineticons:konva-logo-filled",
	});
}

export default Component;
