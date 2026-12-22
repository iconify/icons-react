import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qs_4m46ib.css';
import '../../css/y/yj1mqjb4a.css';
import '../../css/w/w5hczc4-w.css';
import '../../css/i/ibdx2m3aw.css';
import '../../css/i/i0ab-uuju.css';
import '../../css/q/qst6nkbfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qs_4m46ib"/><path class="yj1mqjb4a"/><path class="w5hczc4-w"/><path class="ibdx2m3aw"/><path class="i0ab-uuju"/><path class="qst6nkbfu"/></g>`,
		"fallback": "matita:calendar-range",
	});
}

export default Component;
