import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l6tglk2jt.css';
import '../../css/x/xvbjhr8df.css';
import '../../css/q/qy6ff7tby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l6tglk2jt"/><path class="xvbjhr8df"/><path class="qy6ff7tby"/></g>`,
		"fallback": "biskit:slider-vertical",
	});
}

export default Component;
