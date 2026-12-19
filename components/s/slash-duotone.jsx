import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vxg3b-bxf.css';
import '../../css/w/w8guef4qw.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/w/w91a65b3s.css';
import '../../css/b/b0xv9pkrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vxg3b-bxf"/><path class="w8guef4qw"/><path class="e4huvq9ck"/></g><path class="w91a65b3s"/><path class="b0xv9pkrr"/></g>`,
		"fallback": "fmicon:slash-duotone",
	});
}

export default Component;
