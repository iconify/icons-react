import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tde4wpbkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tde4wpbkp"/>`,
		"fallback": "kineticons:apache-cordova-logo-filled",
	});
}

export default Component;
