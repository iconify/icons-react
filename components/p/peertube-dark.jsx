import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n55op_hzc.css';
import '../../css/r/raxry2s-d.css';
import '../../css/k/kko2tbc9a.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n55op_hzc"/><path class="raxry2s-d"/><path class="kko2tbc9a"/>`,
		"fallback": "selfhst:peertube-dark",
	});
}

export default Component;
