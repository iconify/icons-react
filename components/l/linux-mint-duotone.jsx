import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vzn2k0_ww.css';
import '../../css/z/z84t5nbqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="secondary vzn2k0_ww"/><path class="primary z84t5nbqt"/></g>`,
		"fallback": "iconaut:linux-mint-duotone",
	});
}

export default Component;
