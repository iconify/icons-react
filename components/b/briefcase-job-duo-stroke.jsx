import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o6prybxow.css';
import '../../css/v/v9ild9b6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o6prybxow"/><path class="v9ild9b6h"/>`,
		"fallback": "pikaicons:briefcase-job-duo-stroke",
	});
}

export default Component;
