import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wy9577onf.css';
import '../../css/n/nimp79szz.css';
import '../../css/x/x684ewb-b.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wy9577onf"/><path class="nimp79szz"/><path class="x684ewb-b"/>`,
		"fallback": "devicon:gstreamer",
	});
}

export default Component;
