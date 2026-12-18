import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f3fbq-eyl.css';
import '../../css/o/osf1ekb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f3fbq-eyl"/><path class="osf1ekb9r"/>`,
		"fallback": "pikaicons:dumbbell-duo-stroke",
	});
}

export default Component;
