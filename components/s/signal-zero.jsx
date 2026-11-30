import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/w/wygp9s0in.css';
import '../../css/w/wdgfdtb8y.css';
import '../../css/r/r-hvfrz-j.css';
import '../../css/g/gd6b29wnq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l_eb4_dpd"/><path class="wygp9s0in"/><path class="wdgfdtb8y"/><path class="r-hvfrz-j"/><path class="gd6b29wnq"/></g>`,
		"fallback": "kineticons:signal-zero",
	});
}

export default Component;
