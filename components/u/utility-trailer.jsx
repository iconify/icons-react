import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kf1fzpb_a.css';
import '../../css/r/re346upjv.css';
import '../../css/r/rzs_e3b6l.css';
import '../../css/x/x50l07xee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kf1fzpb_a"/><path class="re346upjv"/><path class="rzs_e3b6l"/><path class="x50l07xee"/></g>`,
		"fallback": "iconaut:utility-trailer",
	});
}

export default Component;
