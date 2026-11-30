import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qpx7hwblc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qpx7hwblc"/>`,
		"fallback": "kineticons:openjs-foundation-logo",
	});
}

export default Component;
