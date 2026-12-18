import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/v/vsk0alb7r.css';
import '../../css/l/lw_wcd47w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="vsk0alb7r"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="lw_wcd47w"/></g>`,
		"fallback": "kubai-line:circle-chevron-right",
	});
}

export default Component;
