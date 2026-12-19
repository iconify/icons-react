import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i30n-83vm.css';
import '../../css/m/m9gyyx7vr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i30n-83vm"/><path class="m9gyyx7vr"/></g>`,
		"fallback": "fmicon:link-2-2",
	});
}

export default Component;
