import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/ja0j-8b6r.css';
import '../../css/l/lv1cpf3lb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ja0j-8b6r"/><path class="lv1cpf3lb"/></g>`,
		"fallback": "fmicon:verify-outline",
	});
}

export default Component;
