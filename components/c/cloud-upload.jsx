import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/k390c_bgb.css';
import '../../css/r/r_nlw7bit.css';
import '../../css/c/c-p_uibau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGmtvJdbOZ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="k390c_bgb"/></mask></defs><g mask="url(#SVGmtvJdbOZ)"><path class="r_nlw7bit"/></g><path class="c-p_uibau"/></g>`,
		"fallback": "kubai-line:cloud-upload",
	});
}

export default Component;
