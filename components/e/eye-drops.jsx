import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pjhfr6b3y.css';
import '../../css/w/weuabdj9j.css';
import '../../css/w/w04uop_bh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pjhfr6b3y"/><path class="weuabdj9j"/><path class="w04uop_bh"/></g>`,
		"fallback": "kubai-line:eye-drops",
	});
}

export default Component;
