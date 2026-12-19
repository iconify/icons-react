import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nan8a4b2o.css';
import '../../css/t/tg5njgmdr.css';
import '../../css/l/l5wqh3bzp.css';
import '../../css/g/g21ybisyf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nan8a4b2o"/><path class="tg5njgmdr"/><path class="l5wqh3bzp"/><path class="g21ybisyf"/></g>`,
		"fallback": "fmicon:grid-3-bulk",
	});
}

export default Component;
