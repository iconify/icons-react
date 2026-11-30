import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h4lttsb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h4lttsb2f"/>`,
		"fallback": "kineticons:google-gemini-logo-filled",
	});
}

export default Component;
