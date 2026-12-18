import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vzs3zzbns.css';
import '../../css/t/t9hobebzt.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vzs3zzbns"/><path class="t9hobebzt"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:grid-topbar",
	});
}

export default Component;
