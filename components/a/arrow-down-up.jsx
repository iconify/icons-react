import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/u2dpopbgt.css';
import '../../css/x/xo_gd8nyb.css';
import '../../css/r/riikrvqgw.css';
import '../../css/l/lr8p_dsaa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="u2dpopbgt wm-shadow"/><path class="wm-shadow xo_gd8nyb"/><path class="riikrvqgw"/><path class="lr8p_dsaa"/></g>`,
		"fallback": "withicons-brutal:arrow-down-up",
	});
}

export default Component;
