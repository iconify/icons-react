import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/m/m5s4h9b7u.css';
import '../../css/m/mx7gynbgd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="m5s4h9b7u"/><path class="mx7gynbgd"/></g>`,
		"fallback": "fmicon:dash-dash-broken",
	});
}

export default Component;
