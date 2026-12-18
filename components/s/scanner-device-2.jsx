import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r_v3pmbvg.css';
import '../../css/v/v6-1z05qy.css';
import '../../css/r/r01rxybgl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r_v3pmbvg"/><path class="v6-1z05qy"/><path class="r01rxybgl"/></g>`,
		"fallback": "biskit:scanner-device-2",
	});
}

export default Component;
