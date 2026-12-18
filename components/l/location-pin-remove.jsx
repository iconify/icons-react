import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q0nr0abiu.css';
import '../../css/k/ktp0lz51w.css';
import '../../css/y/yxeivzb0o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="q0nr0abiu"/><path class="ktp0lz51w"/><path class="yxeivzb0o"/></g>`,
		"fallback": "biskit:location-pin-remove",
	});
}

export default Component;
