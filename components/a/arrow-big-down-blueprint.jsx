import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/c23kv6xmi.css';
import '../../css/q/qknh7y9fu.css';
import '../../css/c/cf3uzcrzx.css';
import '../../css/r/r8pq1-bcp.css';
import '../../css/m/mwplf7_cr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="c23kv6xmi wm-deco"/><path class="qknh7y9fu wm-deco"/><path class="cf3uzcrzx wm-deco"/><path class="r8pq1-bcp"/><path class="mwplf7_cr"/></g>`,
		"fallback": "withicons:arrow-big-down-blueprint",
	});
}

export default Component;
