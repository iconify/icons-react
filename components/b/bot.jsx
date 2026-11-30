import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oiqd8ksvz.css';
import '../../css/r/ro9c61b_v.css';
import '../../css/p/ps51hhbmz.css';
import '../../css/v/v0zo86bdo.css';
import '../../css/l/l4ntst2nu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oiqd8ksvz"/><path class="ro9c61b_v"/><path class="ps51hhbmz"/><path class="v0zo86bdo"/><path class="l4ntst2nu"/></g>`,
		"fallback": "kubai-line:bot",
	});
}

export default Component;
