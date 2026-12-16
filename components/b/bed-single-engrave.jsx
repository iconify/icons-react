import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/e/eesjbl89v.css';
import '../../css/m/mtkxlnlck.css';
import '../../css/l/lvk83nb7b.css';
import '../../css/q/qmnfak5sl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="eesjbl89v wm-k"/><path class="mtkxlnlck wm-shadow"/><path class="lvk83nb7b wm-k"/><path class="qmnfak5sl wm-a"/></g>`,
		"fallback": "withicons:bed-single-engrave",
	});
}

export default Component;
