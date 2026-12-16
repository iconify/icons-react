import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/b/bmnezxlyp.css';
import '../../css/p/pd40ns_0k.css';
import '../../css/f/f0-1j9kvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="bmnezxlyp"/><path class="pd40ns_0k"/><path class="f0-1j9kvs"/></g>`,
		"fallback": "withicons-bauhaus:sun-snow",
	});
}

export default Component;
