import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/q/qob0op2kq.css';
import '../../css/f/fu6xtx0_m.css';
import '../../css/e/ertgs-bhw.css';
import '../../css/f/ftzhd2bct.css';
import '../../css/s/sli4zgb5i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="qob0op2kq"/><path class="fu6xtx0_m"/><path class="ertgs-bhw"/><path class="ftzhd2bct"/><path class="sli4zgb5i"/></g>`,
		"fallback": "fmicon:dropbox",
	});
}

export default Component;
