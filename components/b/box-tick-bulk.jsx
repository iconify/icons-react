import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gn9og97vh.css';
import '../../css/g/g9tl8abyn.css';
import '../../css/p/pp1biabsj.css';
import '../../css/l/lypqwzbtq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="gn9og97vh"/><path class="g9tl8abyn"/><path class="pp1biabsj"/><path class="lypqwzbtq"/></g>`,
		"fallback": "fmicon:box-tick-bulk",
	});
}

export default Component;
