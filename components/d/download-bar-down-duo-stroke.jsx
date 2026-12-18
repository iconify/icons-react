import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cgtvh035g.css';
import '../../css/e/eg7ppcbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cgtvh035g"/><path class="eg7ppcbbz"/>`,
		"fallback": "pikaicons:download-bar-down-duo-stroke",
	});
}

export default Component;
