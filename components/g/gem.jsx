import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l99dz-pzz.css';
import '../../css/g/gt74wnxbp.css';
import '../../css/f/ffau4vb3i.css';
import '../../css/e/eno2_3lri.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l99dz-pzz wm-shadow"/><path class="gt74wnxbp wm-shadow"/><path class="ffau4vb3i"/><path class="eno2_3lri"/></g>`,
		"fallback": "withicons-brutal:gem",
	});
}

export default Component;
