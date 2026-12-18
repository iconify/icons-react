import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ifgjlnb3c.css';
import '../../css/t/t-bk_fwma.css';
import '../../css/m/mhrdqc5az.css';
import '../../css/l/l5skbk4au.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ifgjlnb3c"/><path class="t-bk_fwma"/><path class="mhrdqc5az"/><path class="l5skbk4au"/></g>`,
		"fallback": "biskit:hourglass-2",
	});
}

export default Component;
