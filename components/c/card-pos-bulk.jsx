import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/oz-iskb4d.css';
import '../../css/v/veltiub9g.css';
import '../../css/s/s-4e_ibjw.css';
import '../../css/y/yz6458b6c.css';
import '../../css/l/latnorbmj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="oz-iskb4d"/><path class="veltiub9g"/><path class="s-4e_ibjw"/><path class="yz6458b6c"/><path class="latnorbmj"/></g>`,
		"fallback": "fmicon:card-pos-bulk",
	});
}

export default Component;
