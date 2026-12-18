import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jicth_b3m.css';
import '../../css/e/eutnf5xsx.css';
import '../../css/g/ggrystbjk.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jicth_b3m"/><path class="eutnf5xsx"/><path class="ggrystbjk"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:refresh-square",
	});
}

export default Component;
