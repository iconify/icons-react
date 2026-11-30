import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/plt32v25y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="plt32v25y"/>`,
		"fallback": "kineticons:planetscale-logo-filled",
	});
}

export default Component;
