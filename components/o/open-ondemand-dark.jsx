import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jfr4_ybyr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="jfr4_ybyr"/>`,
		"fallback": "selfhst:open-ondemand-dark",
	});
}

export default Component;
