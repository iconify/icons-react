import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/touc41vyl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="touc41vyl"/>`,
		"fallback": "kineticons:metasploit-logo-filled",
	});
}

export default Component;
