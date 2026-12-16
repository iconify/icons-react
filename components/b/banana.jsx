import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/r/r1uwh6byz.css';
import '../../css/u/ujpwggbrb.css';
import '../../css/y/y5fuaob3a.css';
import '../../css/l/lj-os3f0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="r1uwh6byz wm-shadow"/><path class="ujpwggbrb wm-shadow"/><path class="y5fuaob3a"/><path class="lj-os3f0e"/></g>`,
		"fallback": "withicons-brutal:banana",
	});
}

export default Component;
