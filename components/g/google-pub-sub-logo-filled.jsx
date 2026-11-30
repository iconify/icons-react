import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/twldcl8gl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="twldcl8gl"/>`,
		"fallback": "kineticons:google-pub-sub-logo-filled",
	});
}

export default Component;
