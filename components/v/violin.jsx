import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/y/y0u-7w8he.css';
import '../../css/z/z9kbrqiwg.css';
import '../../css/h/hng3n8j_j.css';
import '../../css/a/aadd_trsg.css';
import '../../css/b/bh1dk-bal.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow y0u-7w8he"/><path class="wm-shadow z9kbrqiwg"/><path class="hng3n8j_j"/><path class="aadd_trsg"/><path class="bh1dk-bal"/></g>`,
		"fallback": "withicons-brutal:violin",
	});
}

export default Component;
