import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bl6-9tn-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bl6-9tn-w"/>`,
		"fallback": "pikaicons:chevron-down",
	});
}

export default Component;
