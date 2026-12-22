import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qc4oyb7ji.css';
import '../../css/c/cnbk0dbyl.css';
import '../../css/s/sisglivdb.css';
import '../../css/w/wgaqucc_d.css';
import '../../css/x/xs_pskb9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="qc4oyb7ji"/><path class="cnbk0dbyl"/><path class="sisglivdb"/><path class="wgaqucc_d"/><path class="xs_pskb9o"/></g>`,
		"fallback": "matita:map-pin-off",
	});
}

export default Component;
