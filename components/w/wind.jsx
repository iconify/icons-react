import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ymy7-45am.css';
import '../../css/p/p5u8wwbaa.css';
import '../../css/m/m5unfsofg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ymy7-45am"/><path class="p5u8wwbaa"/><path class="m5unfsofg"/></g>`,
		"fallback": "biskit:wind",
	});
}

export default Component;
