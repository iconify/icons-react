import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t1_oxbr1k.css';
import '../../css/k/kwqx8ac0d.css';
import '../../css/t/tyoys771l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="t1_oxbr1k"/><path class="kwqx8ac0d"/><path class="tyoys771l"/></g>`,
		"fallback": "fmicon:map-2-outline",
	});
}

export default Component;
