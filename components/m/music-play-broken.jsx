import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2l28pbns.css';
import '../../css/x/xifnfje-y.css';
import '../../css/u/ur6b199wo.css';
import '../../css/h/hk4iop1-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n2l28pbns"/><path class="xifnfje-y"/><path class="ur6b199wo"/><path class="hk4iop1-m"/></g>`,
		"fallback": "fmicon:music-play-broken",
	});
}

export default Component;
