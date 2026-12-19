import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2hiisb7u.css';
import '../../css/k/k-og_s24c.css';
import '../../css/r/rby1nlbkq.css';
import '../../css/a/acp_lobpd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x2hiisb7u"/><path class="k-og_s24c"/><path class="rby1nlbkq"/><path class="acp_lobpd"/></g>`,
		"fallback": "fmicon:smart-home-outline",
	});
}

export default Component;
