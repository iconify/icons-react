import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/fpr_-p0ko.css';
import '../../css/d/d2oe58iro.css';
import '../../css/o/o0k5ydb-w.css';
import '../../css/d/dtzrgd2_v.css';
import '../../css/b/bpms0i0et.css';
import '../../css/u/uxlxe02kk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="fpr_-p0ko wm-k"/><path class="d2oe58iro wm-a"/><path class="o0k5ydb-w wm-shadow"/><path class="dtzrgd2_v wm-k"/><path class="bpms0i0et wm-a"/><path class="uxlxe02kk wm-k"/></g>`,
		"fallback": "withicons:ferris-wheel-engrave",
	});
}

export default Component;
