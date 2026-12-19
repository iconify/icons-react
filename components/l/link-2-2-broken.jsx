import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i30n-83vm.css';
import '../../css/j/jfkqrq6wm.css';
import '../../css/w/wa0184b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i30n-83vm"/><path class="jfkqrq6wm"/><path class="wa0184b6v"/></g>`,
		"fallback": "fmicon:link-2-2-broken",
	});
}

export default Component;
