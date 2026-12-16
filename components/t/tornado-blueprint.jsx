import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/n9iz0pywf.css';
import '../../css/n/n6h--pboe.css';
import '../../css/x/x5_az9x8u.css';
import '../../css/t/t28depb4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="n9iz0pywf wm-deco"/><path class="n6h--pboe wm-k"/><path class="wm-a x5_az9x8u"/><path class="t28depb4v wm-k"/></g>`,
		"fallback": "withicons:tornado-blueprint",
	});
}

export default Component;
