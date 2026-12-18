import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/f/f82_hkbtv.css';
import '../../css/n/n204uslhb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="f82_hkbtv"/><path class="n204uslhb"/></g>`,
		"fallback": "biskit:double-chevron-up-square",
	});
}

export default Component;
