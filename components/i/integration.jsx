import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yuv08-baz.css';
import '../../css/f/f70tqqb_s.css';
import '../../css/s/syj0bwq2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="yuv08-baz"/><rect class="f70tqqb_s"/><path class="syj0bwq2w"/></g>`,
		"fallback": "nodo:integration",
	});
}

export default Component;
