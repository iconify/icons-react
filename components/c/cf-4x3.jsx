import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e_p600b_b.css';
import '../../css/a/aobijxokk.css';
import '../../css/y/yct43ccwu.css';
import '../../css/g/gisne_b3y.css';
import '../../css/h/h9r8npbau.css';
import '../../css/r/rbkm8kb3k.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e_p600b_b"/><path class="aobijxokk"/><path class="yct43ccwu"/><path class="gisne_b3y"/><path class="h9r8npbau"/><path class="rbkm8kb3k"/>`,
		"fallback": "flag:cf-4x3",
	});
}

export default Component;
