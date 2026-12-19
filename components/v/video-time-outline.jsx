import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m1mipvhhn.css';
import '../../css/b/bfaeoobfb.css';
import '../../css/y/ymq4gtb0t.css';
import '../../css/g/gyar64b7d.css';
import '../../css/f/f_nfqtbqu.css';
import '../../css/f/fqx-0bcqa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m1mipvhhn"/><path class="bfaeoobfb"/><path class="ymq4gtb0t"/><path class="gyar64b7d"/><path class="f_nfqtbqu"/><path class="fqx-0bcqa"/></g>`,
		"fallback": "fmicon:video-time-outline",
	});
}

export default Component;
