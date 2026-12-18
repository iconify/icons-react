import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-a86b9uj.css';
import '../../css/m/mkq3r1bzw.css';
import '../../css/r/rmip85brw.css';
import '../../css/y/yfc_noj1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="z-a86b9uj"><path class="mkq3r1bzw"/><path class="rmip85brw"/></g><path class="yfc_noj1s"/>`,
		"fallback": "pikaicons:map-duo-stroke",
	});
}

export default Component;
