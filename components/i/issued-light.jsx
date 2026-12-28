import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g_wfwjb-r.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g_wfwjb-r"/>`,
		"fallback": "selfhst:issued-light",
	});
}

export default Component;
