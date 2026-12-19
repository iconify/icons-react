import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/ibd7mbc7b.css';
import '../../css/o/ovhw6fb-p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ibd7mbc7b"/><path class="ovhw6fb-p"/></g>`,
		"fallback": "fmicon:heart-edit-bulk",
	});
}

export default Component;
