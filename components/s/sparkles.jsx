import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xt3_t0bns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="xt3_t0bns"/>`,
		"fallback": "meteor-icons:sparkles",
	});
}

export default Component;
