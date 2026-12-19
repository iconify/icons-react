import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/t/t61vm4b1i.css';
import '../../css/l/l5mwb2bji.css';
import '../../css/b/bh1v72iad.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path clip-rule="evenodd" class="t61vm4b1i"/></g><path class="l5mwb2bji"/><path class="bh1v72iad"/></g>`,
		"fallback": "fmicon:bluetooth-circle-duotone",
	});
}

export default Component;
