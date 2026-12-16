import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dhd3-4bvg.css';
import '../../css/b/btgomj85l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dhd3-4bvg secondary"/><path class="btgomj85l primary"/></g>`,
		"fallback": "iconaut:laptop-record-duotone",
	});
}

export default Component;
