import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/e/e19b9jwpa.css';
import '../../css/p/prnemljej.css';
import '../../css/c/cngi7-7zl.css';
import '../../css/m/m63cuibyb.css';
import '../../css/d/d9jf-2qkq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="e19b9jwpa"/><path class="prnemljej"/><path class="cngi7-7zl"/><path class="m63cuibyb"/><path class="d9jf-2qkq"/></g>`,
		"fallback": "fmicon:house-outline",
	});
}

export default Component;
