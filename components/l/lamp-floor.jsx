import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vppow9zyz.css';
import '../../css/t/t__sm6qhg.css';
import '../../css/v/v4rjr4bwz.css';
import '../../css/z/zsy6mrl8z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vppow9zyz wm-shadow"/><path class="t__sm6qhg wm-shadow"/><path class="v4rjr4bwz"/><path class="zsy6mrl8z"/></g>`,
		"fallback": "withicons-brutal:lamp-floor",
	});
}

export default Component;
