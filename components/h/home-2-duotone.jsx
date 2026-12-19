import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z3jnqwbaf.css';
import '../../css/w/wgc-bccfz.css';
import '../../css/i/iy1tzcc4a.css';
import '../../css/z/zzhtiabfu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z3jnqwbaf"/><path class="wgc-bccfz"/></g><path class="iy1tzcc4a"/><path class="zzhtiabfu"/></g>`,
		"fallback": "fmicon:home-2-duotone",
	});
}

export default Component;
