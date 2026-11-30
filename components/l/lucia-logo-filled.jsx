import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vh6jr_4ou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vh6jr_4ou"/>`,
		"fallback": "kineticons:lucia-logo-filled",
	});
}

export default Component;
