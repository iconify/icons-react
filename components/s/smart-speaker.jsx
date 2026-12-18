import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/v/vbmisrthf.css';
import '../../css/u/uksez2b_p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="vbmisrthf"/><path class="uksez2b_p"/></g>`,
		"fallback": "biskit:smart-speaker",
	});
}

export default Component;
