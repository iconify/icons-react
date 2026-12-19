import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/epqcz2bvp.css';
import '../../css/c/ci_tk0bhs.css';
import '../../css/b/bifln_bzp.css';
import '../../css/z/z7lou0t_h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="epqcz2bvp"/><path class="ci_tk0bhs"/><path class="bifln_bzp"/><path class="z7lou0t_h"/></g>`,
		"fallback": "fmicon:devices-bulk",
	});
}

export default Component;
