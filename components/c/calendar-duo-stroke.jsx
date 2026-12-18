import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z3fp2aciv.css';
import '../../css/e/e7ksoccgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z3fp2aciv"/><path class="e7ksoccgz"/>`,
		"fallback": "pikaicons:calendar-duo-stroke",
	});
}

export default Component;
