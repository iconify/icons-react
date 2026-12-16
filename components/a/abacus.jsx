import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rjwg25uvv.css';
import '../../css/e/e5j6rebhe.css';
import '../../css/w/wkwa9saxu.css';
import '../../css/q/q_gwb-3_h.css';
import '../../css/a/aco6a6byu.css';
import '../../css/j/j5d06wbxp.css';
import '../../css/h/h6htgowwk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rjwg25uvv wm-shadow"/><path class="e5j6rebhe"/><path class="wkwa9saxu"/><path class="q_gwb-3_h"/><path class="aco6a6byu"/><path class="j5d06wbxp wm-shine"/><path class="h6htgowwk"/>`,
		"fallback": "withicons-plush:abacus",
	});
}

export default Component;
