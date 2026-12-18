import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/yxeivzb0o.css';
import '../../css/y/ym5dyuy9h.css';
import '../../css/o/opysxtbvq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="yxeivzb0o"/><path class="ym5dyuy9h"/><path class="opysxtbvq"/></g>`,
		"fallback": "biskit:location-pin-add",
	});
}

export default Component;
