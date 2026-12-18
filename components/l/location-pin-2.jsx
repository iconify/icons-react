import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/aa-yxabed.css';
import '../../css/g/ghzmpmbcv.css';
import '../../css/z/zgiwnpbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="aa-yxabed"/><path class="ghzmpmbcv"/><path class="zgiwnpbun"/></g>`,
		"fallback": "biskit:location-pin-2",
	});
}

export default Component;
