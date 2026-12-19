import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mkklm69ap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mkklm69ap"/>`,
		"fallback": "qingicon:file-asterisk-corner",
	});
}

export default Component;
