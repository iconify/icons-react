import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ogko4ybpn.css';
import '../../css/c/cafarnbck.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ogko4ybpn"/><path class="cafarnbck"/>`,
		"fallback": "selfhst:gunkly-light",
	});
}

export default Component;
