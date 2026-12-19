import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s__8w9brr.css';
import '../../css/a/anbeooe_n.css';
import '../../css/j/jv3olib_y.css';
import '../../css/a/aqt_srb8c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="s__8w9brr"/><path class="anbeooe_n"/><path class="jv3olib_y"/><path class="aqt_srb8c"/></g>`,
		"fallback": "fmicon:gallery-tick-twotone",
	});
}

export default Component;
