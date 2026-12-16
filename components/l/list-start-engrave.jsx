import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oa29y7bly.css';
import '../../css/n/ncnno4r5u.css';
import '../../css/i/iqm3umemz.css';
import '../../css/q/qb8r96btl.css';
import '../../css/b/b4gj_pb7d.css';
import '../../css/r/ri-p-my3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="oa29y7bly wm-k"/><path class="ncnno4r5u wm-a"/><path class="iqm3umemz wm-shadow"/><path class="qb8r96btl wm-k"/><path class="b4gj_pb7d wm-a"/><path class="ri-p-my3h wm-a"/></g>`,
		"fallback": "withicons:list-start-engrave",
	});
}

export default Component;
