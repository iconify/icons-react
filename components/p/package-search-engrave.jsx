import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r6bzmjbwl.css';
import '../../css/j/j5c8_pcdx.css';
import '../../css/e/edpmc3pqd.css';
import '../../css/l/l0g39js1i.css';
import '../../css/h/hnx-um_7s.css';
import '../../css/z/z1nyakr2i.css';
import '../../css/v/v-dzpkwlt.css';
import '../../css/a/a8h6k6eyz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r6bzmjbwl wm-k"/><path class="j5c8_pcdx wm-a"/><path class="edpmc3pqd wm-s"/><path class="l0g39js1i wm-shadow"/><path class="hnx-um_7s wm-k"/><path class="wm-k z1nyakr2i"/><path class="v-dzpkwlt wm-a"/><path class="a8h6k6eyz wm-s"/></g>`,
		"fallback": "withicons:package-search-engrave",
	});
}

export default Component;
