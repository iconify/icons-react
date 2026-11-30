import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uofxmgbeg.css';
import '../../css/p/p-wymwvxm.css';
import '../../css/l/l6prp2cuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uofxmgbeg"/><path class="p-wymwvxm"/><path class="l6prp2cuy"/></g>`,
		"fallback": "kubai-line:balloon",
	});
}

export default Component;
