import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gcvmejbpe.css';
import '../../css/g/gn9og97vh.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/k/kdlk-qbxf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gcvmejbpe"/><path class="gn9og97vh"/><path class="g9tl8abyn"/><path class="kdlk-qbxf"/></g>`,
		"fallback": "fmicon:box-add-bulk",
	});
}

export default Component;
