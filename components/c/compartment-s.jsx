import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y9sc_joxu.css';
import '../../css/r/rtzr8e70l.css';
import '../../css/g/gjyrc9bkx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y9sc_joxu"/><rect class="rtzr8e70l"/><path class="gjyrc9bkx"/></g>`,
		"fallback": "siunta:compartment-s",
	});
}

export default Component;
