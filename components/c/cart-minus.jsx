import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwke8wbln.css';
import '../../css/r/r_4-sbzdm.css';
import '../../css/z/zm9pbgbsy.css';
import '../../css/v/vji2s6bix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pwke8wbln"/><circle class="r_4-sbzdm"/><circle class="zm9pbgbsy"/><path class="vji2s6bix"/></g>`,
		"fallback": "siunta:cart-minus",
	});
}

export default Component;
