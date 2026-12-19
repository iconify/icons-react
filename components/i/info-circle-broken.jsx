import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evd_udn_h.css';
import '../../css/n/npexi2b6w.css';
import '../../css/k/k5onilbum.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="evd_udn_h"/><path class="npexi2b6w"/><path class="k5onilbum"/></g>`,
		"fallback": "fmicon:info-circle-broken",
	});
}

export default Component;
