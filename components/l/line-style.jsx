import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/onfzao37n.css';
import '../../css/q/q-j664wnz.css';
import '../../css/w/w9e27qg7s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="onfzao37n"/><path class="q-j664wnz"/><path class="w9e27qg7s"/></g>`,
		"fallback": "kubai-line:line-style",
	});
}

export default Component;
