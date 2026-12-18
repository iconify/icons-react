import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r5v9ls46b.css';
import '../../css/o/oyzzofbpa.css';
import '../../css/z/zgat-acwx.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r5v9ls46b"/><path class="oyzzofbpa"/><path class="zgat-acwx"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:maximize-square",
	});
}

export default Component;
