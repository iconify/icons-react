import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/p/p3mcl-b7b.css';
import '../../css/k/ky_0gqs4f.css';
import '../../css/w/wdpkyhbra.css';
import '../../css/j/jg-x6nq4o.css';
import '../../css/c/cqahlpbsz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="p3mcl-b7b"/><path class="ky_0gqs4f wm-shadow"/><path class="wdpkyhbra"/><path class="jg-x6nq4o"/><path class="cqahlpbsz wm-k"/></g>`,
		"fallback": "withicons:shrimp-engrave",
	});
}

export default Component;
