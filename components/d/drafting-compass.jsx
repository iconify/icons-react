import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/i/irn7ygbpj.css';
import '../../css/s/s_vbpw2hu.css';
import '../../css/v/vj1cnoy-m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="irn7ygbpj wm-shadow"/><path class="s_vbpw2hu wm-shadow"/><path class="vj1cnoy-m"/></g>`,
		"fallback": "withicons-brutal:drafting-compass",
	});
}

export default Component;
