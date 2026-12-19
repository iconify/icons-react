import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nfkylk0kd.css';
import '../../css/m/mt4u4mbtd.css';
import '../../css/m/m33x-ownv.css';
import '../../css/q/qsq7jnbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nfkylk0kd"/><path class="mt4u4mbtd"/><path class="m33x-ownv"/><path class="qsq7jnbfm"/></g>`,
		"fallback": "fmicon:volume-high-broken",
	});
}

export default Component;
