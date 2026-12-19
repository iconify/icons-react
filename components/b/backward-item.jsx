import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl8yw1b3p.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/l/ln0k_ebwe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xl8yw1b3p"/><path class="n4kvwgnll"/><path class="ln0k_ebwe"/></g>`,
		"fallback": "fmicon:backward-item",
	});
}

export default Component;
