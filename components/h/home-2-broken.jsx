import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rwktwlw-z.css';
import '../../css/v/vq2o2pbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rwktwlw-z"/><path class="vq2o2pbhc"/></g>`,
		"fallback": "fmicon:home-2-broken",
	});
}

export default Component;
