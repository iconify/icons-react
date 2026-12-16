import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a5ke_q-oc.css';
import '../../css/u/ufhyd-bxp.css';
import '../../css/b/b844028xq.css';
import '../../css/r/rwolppbab.css';
import '../../css/t/t8pn-x8_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="a5ke_q-oc wm-shadow"/><path class="ufhyd-bxp wm-shadow"/><path class="b844028xq"/><path class="rwolppbab"/><path class="t8pn-x8_a"/></g>`,
		"fallback": "withicons-brutal:key-square",
	});
}

export default Component;
