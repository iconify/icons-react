import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x5sk-wbyi.css';
import '../../css/g/gn9og97vh.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/p/pp1biabsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="x5sk-wbyi"/><path class="gn9og97vh"/><path class="g9tl8abyn"/><path class="pp1biabsj"/></g>`,
		"fallback": "fmicon:box-remove-bulk",
	});
}

export default Component;
