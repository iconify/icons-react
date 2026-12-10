import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/oyah68b_x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="oyah68b_x"/>`,
		"fallback": "tabler:sun-arrow-up",
	});
}

export default Component;
