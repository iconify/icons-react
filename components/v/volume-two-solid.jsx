import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/q7f2s_bfv.css';
import '../../css/z/z_-rt32ak.css';
import '../../css/i/i59y_8zxr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="q7f2s_bfv"/><path class="z_-rt32ak"/><path class="i59y_8zxr"/>`,
		"fallback": "pikaicons:volume-two-solid",
	});
}

export default Component;
