import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vin60cizm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vin60cizm"/>`,
		"fallback": "kineticons:alpine-linux-logo-filled",
	});
}

export default Component;
