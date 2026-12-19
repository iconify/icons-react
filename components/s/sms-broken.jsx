import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/kn_9m4b5d.css';
import '../../css/h/heq0q4a3l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="kn_9m4b5d"/><path class="heq0q4a3l"/></g>`,
		"fallback": "fmicon:sms-broken",
	});
}

export default Component;
