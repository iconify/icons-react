import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/ox91w_b_c.css';
import '../../css/f/fluf7fb9x.css';
import '../../css/l/lnzjt3oyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ox91w_b_c"/><path class="fluf7fb9x"/><path class="lnzjt3oyf"/></g>`,
		"fallback": "fmicon:book-saved-twotone",
	});
}

export default Component;
