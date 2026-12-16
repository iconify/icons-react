import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/oi9max_3x.css';
import '../../css/c/czu1habcb.css';
import '../../css/r/r3hbfjbse.css';
import '../../css/l/l6igl7bat.css';
import '../../css/k/kk7w_pb4p.css';
import '../../css/r/r1cc7gbse.css';
import '../../css/w/w869tzl5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="oi9max_3x wm-k"/><path class="czu1habcb wm-a"/><path class="r3hbfjbse wm-shadow"/><path class="l6igl7bat wm-k"/><path class="kk7w_pb4p wm-a"/><path class="r1cc7gbse wm-k"/><path class="w869tzl5h wm-a"/></g>`,
		"fallback": "withicons:arrow-right-left-engrave",
	});
}

export default Component;
