import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gp_og3bej.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/m/mehh3kban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="gp_og3bej"/><path class="xc-pvggcc"/><path class="mehh3kban"/></g>`,
		"fallback": "kubai-line:door",
	});
}

export default Component;
