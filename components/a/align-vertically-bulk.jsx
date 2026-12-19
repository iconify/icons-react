import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q--ab44qw.css';
import '../../css/o/oxe-ryi5u.css';
import '../../css/f/fdftzv1hv.css';
import '../../css/l/lp5lzebxf.css';
import '../../css/u/u2qi0g_8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="q--ab44qw"/><path class="oxe-ryi5u"/><path class="fdftzv1hv"/><path class="lp5lzebxf"/><path class="u2qi0g_8f"/></g>`,
		"fallback": "fmicon:align-vertically-bulk",
	});
}

export default Component;
