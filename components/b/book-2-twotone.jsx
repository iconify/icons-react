import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/j6u0hp_mo.css';
import '../../css/f/fluf7fb9x.css';
import '../../css/y/yi7wlb5cx.css';
import '../../css/j/j1h7dtbmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="j6u0hp_mo"/><path class="fluf7fb9x"/><path class="yi7wlb5cx"/><path class="j1h7dtbmp"/></g>`,
		"fallback": "fmicon:book-2-twotone",
	});
}

export default Component;
