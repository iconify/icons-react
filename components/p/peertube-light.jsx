import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/owm-5kbqb.css';
import '../../css/u/upzbjybga.css';
import '../../css/e/efhxtem6m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="owm-5kbqb"/><path class="upzbjybga"/><path class="efhxtem6m"/>`,
		"fallback": "selfhst:peertube-light",
	});
}

export default Component;
