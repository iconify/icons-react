import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hwwa5pogj.css';
import '../../css/c/c_gz6ckox.css';
import '../../css/b/b4-780b4y.css';
import '../../css/v/vk_rhlkyr.css';
import '../../css/a/aevoscc5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="hwwa5pogj wm-shadow"/><path class="c_gz6ckox wm-shadow"/><path class="b4-780b4y"/><path class="vk_rhlkyr"/><path class="aevoscc5z"/></g>`,
		"fallback": "withicons-brutal:whistle",
	});
}

export default Component;
