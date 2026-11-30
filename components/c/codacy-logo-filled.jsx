import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/eye1arb-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="eye1arb-d"/>`,
		"fallback": "kineticons:codacy-logo-filled",
	});
}

export default Component;
