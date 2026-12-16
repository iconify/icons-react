import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xfjggqb5m.css';
import '../../css/j/jojhi7brw.css';
import '../../css/p/p0hgzqj6w.css';
import '../../css/a/as8w5bc_a.css';
import '../../css/m/mm115ac-t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="xfjggqb5m"/><path class="jojhi7brw wm-k"/><path class="p0hgzqj6w wm-a"/><path class="as8w5bc_a wm-k"/><path class="mm115ac-t wm-a"/></g>`,
		"fallback": "withicons:bed-double-sketch",
	});
}

export default Component;
