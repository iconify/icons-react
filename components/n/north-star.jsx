import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/exwrc0-ch.css';
import '../../css/e/eolnkel8b.css';
import '../../css/f/fyakpacbd.css';
import '../../css/b/b-dpkccah.css';
import '../../css/l/lop35yp0d.css';
import '../../css/o/o_t79xbzt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="exwrc0-ch"><path class="eolnkel8b wm-shadow"/><path class="fyakpacbd wm-shadow"/><path class="b-dpkccah wm-shadow"/><path class="lop35yp0d wm-a"/><path class="o_t79xbzt wm-a"/></g>`,
		"fallback": "withicons-brutal:north-star",
	});
}

export default Component;
