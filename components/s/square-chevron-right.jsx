import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p5d-0pbnv.css';
import '../../css/l/lw_wcd47w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="p5d-0pbnv"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="lw_wcd47w"/></g>`,
		"fallback": "kubai-line:square-chevron-right",
	});
}

export default Component;
