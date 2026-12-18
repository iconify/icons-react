import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mf31xe5iv.css';
import '../../css/g/g87myhb4b.css';
import '../../css/e/ec-dsibwg.css';
import '../../css/e/edr4vr70b.css';
import '../../css/v/v6-1z05qy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mf31xe5iv"/><path class="g87myhb4b"/><path class="ec-dsibwg"/><path class="edr4vr70b"/><path class="v6-1z05qy"/></g>`,
		"fallback": "biskit:scanner-bubbles",
	});
}

export default Component;
