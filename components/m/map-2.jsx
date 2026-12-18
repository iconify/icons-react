import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wz59fbc4h.css';
import '../../css/r/rbhwifh7s.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wz59fbc4h"/><path class="rbhwifh7s"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:map-2",
	});
}

export default Component;
