import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y_x4q8uvy.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/j/jtt3eemwv.css';
import '../../css/f/f1u4vcbye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="y_x4q8uvy"/><path class="tr3frx9dn"/><path class="jtt3eemwv"/><path class="f1u4vcbye"/></g>`,
		"fallback": "kubai-line:factory",
	});
}

export default Component;
