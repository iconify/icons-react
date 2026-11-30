import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hwy7p-gni.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hwy7p-gni"/>`,
		"fallback": "kineticons:codefactor-logo-filled",
	});
}

export default Component;
