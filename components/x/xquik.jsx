import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qe6ha1b3n.css';
import '../../css/u/uxyzvlbgr.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qe6ha1b3n"/><path class="uxyzvlbgr"/>`,
		"fallback": "thesvg-color:xquik",
	});
}

export default Component;
