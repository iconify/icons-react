import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rffi8ybjz.css';
import '../../css/t/t_pvgbbrz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="rffi8ybjz"/><path class="t_pvgbbrz"/></g>`,
		"fallback": "kubai-line:exclamation-mark",
	});
}

export default Component;
