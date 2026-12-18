import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l16hze84j.css';
import '../../css/y/yx-m5ccfb.css';
import '../../css/v/v__bkp4wh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="l16hze84j"/><path class="yx-m5ccfb"/><path class="v__bkp4wh"/></g>`,
		"fallback": "biskit:cards-text-2",
	});
}

export default Component;
