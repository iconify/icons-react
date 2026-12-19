import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vv6wqsf-v.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vv6wqsf-v"/>`,
		"fallback": "devicon-plain:cilium-wordmark",
	});
}

export default Component;
