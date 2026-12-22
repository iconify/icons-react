import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/k5_nzzb_s.css';
import '../../css/t/tjge36mtp.css';
import '../../css/o/ol4i1vbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="k5_nzzb_s"/><path class="tjge36mtp"/><path class="ol4i1vbcc"/></g>`,
		"fallback": "matita:video-off",
	});
}

export default Component;
