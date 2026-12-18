import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y3hv-0atr.css';
import '../../css/a/aiz5hvbik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y3hv-0atr"/><path class="aiz5hvbik"/></g>`,
		"fallback": "biskit:explicit",
	});
}

export default Component;
