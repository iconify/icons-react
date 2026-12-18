import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z_i-sfbgr.css';
import '../../css/y/y3pozebda.css';
import '../../css/i/igcye4blv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z_i-sfbgr"/><path class="y3pozebda"/><path class="igcye4blv"/></g>`,
		"fallback": "kubai-line:ring-light",
	});
}

export default Component;
