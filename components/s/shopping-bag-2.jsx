import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/z/zp-pacbhs.css';
import '../../css/u/ugel25gsm.css';
import '../../css/c/c2trswvhg.css';
import '../../css/k/k1j5ocbnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="zp-pacbhs"/><path class="ugel25gsm"/><path class="c2trswvhg"/><path class="k1j5ocbnd"/></g>`,
		"fallback": "biskit:shopping-bag-2",
	});
}

export default Component;
