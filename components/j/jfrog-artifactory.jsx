import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ei1l7cc7s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ei1l7cc7s"/>`,
		"fallback": "selfhst:jfrog-artifactory",
	});
}

export default Component;
