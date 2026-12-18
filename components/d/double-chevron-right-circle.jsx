import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qjc4kubqp.css';
import '../../css/y/yiog35bvr.css';
import '../../css/x/x6bcchvrf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qjc4kubqp"/><path class="yiog35bvr"/><path class="x6bcchvrf"/></g>`,
		"fallback": "biskit:double-chevron-right-circle",
	});
}

export default Component;
