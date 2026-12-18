import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/i/i-yfdbb2f.css';
import '../../css/p/prtgp0bix.css';
import '../../css/f/ffjm1wbyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="i-yfdbb2f"/><path class="prtgp0bix"/><path class="ffjm1wbyb"/></g>`,
		"fallback": "kubai-line:sprout",
	});
}

export default Component;
