import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sg3tfst1w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="sg3tfst1w"/>`,
		"fallback": "selfhst:cubepath-dark",
	});
}

export default Component;
