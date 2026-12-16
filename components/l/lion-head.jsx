import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/gw8yfs7mw.css';
import '../../css/d/d5x4ykbaq.css';
import '../../css/y/yhnvhqi3f.css';
import '../../css/q/qt3213ugy.css';
import '../../css/d/d9509-kxn.css';
import '../../css/d/du0i95bhu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="gw8yfs7mw wm-shadow"/><path class="d5x4ykbaq wm-shadow"/><path class="yhnvhqi3f"/><path class="qt3213ugy"/><path class="d9509-kxn"/><path class="du0i95bhu wm-s"/></g>`,
		"fallback": "withicons-brutal:lion-head",
	});
}

export default Component;
