import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c221-se9n.css';
import '../../css/c/cdlud1bch.css';
import '../../css/c/cl7k6p2hq.css';
import '../../css/e/e09z5bnpa.css';
import '../../css/s/szphaubke.css';
import '../../css/y/y8r9grc6v.css';
import '../../css/r/r7lmnvr5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c221-se9n"/><path class="cdlud1bch"/><path class="cl7k6p2hq"/></g><path class="e09z5bnpa"/><path class="szphaubke"/><path class="y8r9grc6v"/><path class="r7lmnvr5v"/></g>`,
		"fallback": "fmicon:arrow-swap-horizontal-duotone",
	});
}

export default Component;
