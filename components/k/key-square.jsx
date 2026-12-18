import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lendpvmnc.css';
import '../../css/u/ulvck7t3y.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lendpvmnc"/><path class="ulvck7t3y"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:key-square",
	});
}

export default Component;
