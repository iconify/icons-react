import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/iuenogdrb.css';
import '../../css/t/tv2f2ub6j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="iuenogdrb"/><path class="tv2f2ub6j"/></g>`,
		"fallback": "biskit:settings-2",
	});
}

export default Component;
