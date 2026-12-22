import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/shagfqkxd.css';
import '../../css/d/dtf_m7h7k.css';
import '../../css/c/cw626oiae.css';
import '../../css/y/yu2sm7vav.css';
import '../../css/q/qxu_fkhuo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="shagfqkxd"/><path class="dtf_m7h7k"/><path class="cw626oiae"/><path class="yu2sm7vav"/><path class="qxu_fkhuo"/></g>`,
		"fallback": "matita:hard-drive-download",
	});
}

export default Component;
