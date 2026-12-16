import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wclbmvj7k.css';
import '../../css/j/jv6v4bcpo.css';
import '../../css/z/z4ju85v7s.css';
import '../../css/d/d1n10irxu.css';
import '../../css/k/k2ap06b7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wclbmvj7k wm-shadow"/><path class="jv6v4bcpo wm-shadow"/><path class="z4ju85v7s"/><path class="d1n10irxu"/><path class="k2ap06b7l"/></g>`,
		"fallback": "withicons-brutal:shield-ban",
	});
}

export default Component;
