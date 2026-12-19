import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i30n-83vm.css';
import '../../css/p/pb9_fv62e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i30n-83vm"/><path class="pb9_fv62e"/></g>`,
		"fallback": "fmicon:link-2-2-twotone",
	});
}

export default Component;
