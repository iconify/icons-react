import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tm5699bmv.css';
import '../../css/k/k2jxzsrcr.css';
import '../../css/v/vn6wpofbh.css';
import '../../css/l/l5vpx4b0l.css';
import '../../css/k/kxn1glb-q.css';
import '../../css/n/nyqu_9yag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tm5699bmv"/><path class="k2jxzsrcr"/><path class="vn6wpofbh"/></g><path class="l5vpx4b0l"/><path class="kxn1glb-q"/><path class="nyqu_9yag"/></g>`,
		"fallback": "fmicon:bubble-duotone",
	});
}

export default Component;
