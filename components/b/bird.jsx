import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pmzf2sbym.css';
import '../../css/v/vgh2z-git.css';
import '../../css/u/uux1-pbap.css';
import '../../css/m/mxp-i9-4e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pmzf2sbym"/><path class="vgh2z-git"/><path class="uux1-pbap"/><path class="mxp-i9-4e"/></g>`,
		"fallback": "kubai-line:bird",
	});
}

export default Component;
