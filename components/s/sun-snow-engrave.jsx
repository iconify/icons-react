import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sqb3ljije.css';
import '../../css/x/xcmqjvbhu.css';
import '../../css/c/cv5arpbxt.css';
import '../../css/l/lpxvw23em.css';
import '../../css/c/c3vv9bbso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="sqb3ljije wm-k"/><path class="wm-a xcmqjvbhu"/><path class="cv5arpbxt wm-shadow"/><path class="lpxvw23em wm-k"/><path class="c3vv9bbso wm-a"/></g>`,
		"fallback": "withicons:sun-snow-engrave",
	});
}

export default Component;
