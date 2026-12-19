import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/nqsljf3qr.css';
import '../../css/k/kyvw66bnf.css';
import '../../css/a/auwp92bti.css';
import '../../css/j/jttc2rbhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="nqsljf3qr"/><path class="kyvw66bnf"/></g><path class="auwp92bti"/><path class="jttc2rbhe"/></g>`,
		"fallback": "fmicon:xrp-xrp-duotone",
	});
}

export default Component;
