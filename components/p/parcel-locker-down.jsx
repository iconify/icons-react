import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/q/qs3r3vbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b7n-ycbdc"/><path class="qs3r3vbun"/></g>`,
		"fallback": "siunta:parcel-locker-down",
	});
}

export default Component;
