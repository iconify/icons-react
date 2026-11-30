import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qaleg1blr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qaleg1blr"/>`,
		"fallback": "kineticons:xstate-logo",
	});
}

export default Component;
