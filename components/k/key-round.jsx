import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zojgl-b0e.css';
import '../../css/j/j8wpbbcvn.css';
import '../../css/m/mb_4ttbto.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zojgl-b0e"/><path class="j8wpbbcvn"/><path class="mb_4ttbto"/></g>`,
		"fallback": "kubai-line:key-round",
	});
}

export default Component;
