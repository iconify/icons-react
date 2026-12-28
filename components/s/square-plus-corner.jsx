import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jbv2uwb_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jbv2uwb_u"/>`,
		"fallback": "vadivam:square-plus-corner",
	});
}

export default Component;
