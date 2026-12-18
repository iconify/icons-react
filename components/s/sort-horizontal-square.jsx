import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fowo-6w1j.css';
import '../../css/s/s9-ocmbax.css';
import '../../css/i/i2ftt8zzr.css';
import '../../css/c/crn-y8zmw.css';
import '../../css/v/vh7bctbdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fowo-6w1j"/><path class="s9-ocmbax"/><path class="i2ftt8zzr"/><path class="crn-y8zmw"/><path class="vh7bctbdq"/></g>`,
		"fallback": "biskit:sort-horizontal-square",
	});
}

export default Component;
