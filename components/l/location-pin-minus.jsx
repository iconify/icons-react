import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/gu46tccid.css';
import '../../css/y/yxeivzb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="gu46tccid"/><path class="yxeivzb0o"/></g>`,
		"fallback": "biskit:location-pin-minus",
	});
}

export default Component;
