import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvo7txbkg.css';
import '../../css/e/evd_udn_h.css';
import '../../css/k/k5onilbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wvo7txbkg"/><path class="evd_udn_h"/><path class="k5onilbum"/></g>`,
		"fallback": "fmicon:info-circle",
	});
}

export default Component;
