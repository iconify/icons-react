import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxcmysd5m.css';
import '../../css/v/vfj8f-bln.css';
import '../../css/j/jd6osklqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yxcmysd5m"/><line x1="12" x2="12" y1="6.5" y2="10.5"/><path class="vfj8f-bln"/><path class="jd6osklqv"/></g>`,
		"fallback": "nodo:water-temperature",
	});
}

export default Component;
