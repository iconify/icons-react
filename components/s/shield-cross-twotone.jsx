import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nporhcc9l.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/s/su3lrnb2n.css';
import '../../css/i/izfxc0-ao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nporhcc9l"/><g class="fj-6xh4wb"><path class="su3lrnb2n"/><path class="izfxc0-ao"/></g></g>`,
		"fallback": "fmicon:shield-cross-twotone",
	});
}

export default Component;
