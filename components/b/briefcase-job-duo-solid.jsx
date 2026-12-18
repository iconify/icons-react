import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rfmrssbbf.css';
import '../../css/p/p96x_c7ow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rfmrssbbf"/><path clip-rule="evenodd" class="p96x_c7ow"/>`,
		"fallback": "pikaicons:briefcase-job-duo-solid",
	});
}

export default Component;
