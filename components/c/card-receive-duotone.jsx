import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jw111wezf.css';
import '../../css/i/i0yl7_bmm.css';
import '../../css/d/dkjkxe2as.css';
import '../../css/i/if23s8bnf.css';
import '../../css/n/nzu4240wr.css';
import '../../css/n/nha0hhbzv.css';
import '../../css/e/ergopvbns.css';
import '../../css/q/q4w-rsc7d.css';
import '../../css/y/yqubonb2k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jw111wezf"/><path class="i0yl7_bmm"/><path class="dkjkxe2as"/></g><path class="if23s8bnf"/><path class="nzu4240wr"/><path class="nha0hhbzv"/><path class="ergopvbns"/><path class="q4w-rsc7d"/><path class="yqubonb2k"/></g>`,
		"fallback": "fmicon:card-receive-duotone",
	});
}

export default Component;
