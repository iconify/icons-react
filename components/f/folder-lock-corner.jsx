import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h94-trbmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h94-trbmr"/>`,
		"fallback": "qingicon:folder-lock-corner",
	});
}

export default Component;
