import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y5vgbcb_s.css';
import '../../css/r/rfq28m8wg.css';
import '../../css/l/lju2xjr2g.css';
import '../../css/c/c9fnpsbop.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="y5vgbcb_s"/><path class="rfq28m8wg"/><path class="lju2xjr2g"/><path class="c9fnpsbop"/>`,
		"fallback": "flag:cl-4x3",
	});
}

export default Component;
