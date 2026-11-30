import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rrvq73q0c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rrvq73q0c"/>`,
		"fallback": "kineticons:visx-logo-filled",
	});
}

export default Component;
