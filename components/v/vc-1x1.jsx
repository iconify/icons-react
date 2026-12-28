import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hudpxfbrf.css';
import '../../css/g/g-wxfoi6j.css';
import '../../css/v/vr759ybkj.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hudpxfbrf"/><path class="g-wxfoi6j"/><path class="vr759ybkj"/>`,
		"fallback": "flag:vc-1x1",
	});
}

export default Component;
