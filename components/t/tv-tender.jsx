import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t3dce1b6r.css';
import '../../css/h/h-_h5gbjg.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="t3dce1b6r"/><path class="h-_h5gbjg"/>`,
		"fallback": "selfhst:tv-tender",
	});
}

export default Component;
