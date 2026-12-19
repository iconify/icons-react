import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/ihyt9rbzh.css';
import '../../css/k/kskh30bzm.css';
import '../../css/n/n6kdhccvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="ihyt9rbzh"/><path class="kskh30bzm"/><path class="n6kdhccvk"/></g>`,
		"fallback": "fmicon:sort-twotone",
	});
}

export default Component;
