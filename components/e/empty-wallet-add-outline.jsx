import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/ti7b5xfox.css';
import '../../css/a/agsqn_b8s.css';
import '../../css/s/saga-gbhu.css';
import '../../css/o/o0_jbabtw.css';
import '../../css/r/rbc8ghblj.css';
import '../../css/k/k5iw2dbbe.css';
import '../../css/k/khnik-b3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ti7b5xfox"/><path class="agsqn_b8s"/><path class="saga-gbhu"/><path class="o0_jbabtw"/><path class="rbc8ghblj"/><path class="k5iw2dbbe"/><path class="khnik-b3k"/></g>`,
		"fallback": "fmicon:empty-wallet-add-outline",
	});
}

export default Component;
