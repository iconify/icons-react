import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zpcwh0brf.css';
import '../../css/w/wvgrtba5u.css';
import '../../css/g/gv25n8q_n.css';
import '../../css/j/j012s0bcs.css';
import '../../css/i/iaa7x3bdq.css';
import '../../css/f/f8nei9b6k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wm-k zpcwh0brf"/><path class="wm-k wvgrtba5u"/><path class="gv25n8q_n wm-k"/><path class="j012s0bcs wm-a"/><path class="iaa7x3bdq wm-a"/><path class="f8nei9b6k wm-a"/></g>`,
		"fallback": "withicons-anime:arrow-down-up",
	});
}

export default Component;
