import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w48gu7bbh.css';
import '../../css/m/mnb9uhb3j.css';
import '../../css/m/mtn5qzbxa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="w48gu7bbh"/><path class="mnb9uhb3j"/><path class="mtn5qzbxa"/></g>`,
		"fallback": "fmicon:nem-xem-broken",
	});
}

export default Component;
