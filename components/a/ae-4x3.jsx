import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/w3qyotkzp.css';
import '../../css/d/dwdj3_b_r.css';
import '../../css/r/r38kscbse.css';
import '../../css/l/ls420-bay.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="w3qyotkzp"/><path class="dwdj3_b_r"/><path class="r38kscbse"/><path class="ls420-bay"/>`,
		"fallback": "flag:ae-4x3",
	});
}

export default Component;
