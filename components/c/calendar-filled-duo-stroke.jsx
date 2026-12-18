import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3fp2aciv.css';
import '../../css/o/onit-jbwd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3fp2aciv"/><path class="onit-jbwd"/>`,
		"fallback": "pikaicons:calendar-filled-duo-stroke",
	});
}

export default Component;
