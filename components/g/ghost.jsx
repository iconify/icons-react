import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/poq2frb-s.css';
import '../../css/o/ouplkbbdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="poq2frb-s"/><path class="ouplkbbdy"/></g>`,
		"fallback": "kubai-line:ghost",
	});
}

export default Component;
