import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i4xwcubqr.css';
import '../../css/n/niml8ybas.css';
import '../../css/n/nyl-f0buq.css';
import '../../css/q/q8aqnrehc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i4xwcubqr"/><path class="niml8ybas"/><path class="nyl-f0buq"/><circle class="q8aqnrehc"/></g>`,
		"fallback": "biskit:heart-lock",
	});
}

export default Component;
