import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/tn5-embbr.css';
import '../../css/u/uek50cowu.css';
import '../../css/z/zv833g55c.css';
import '../../css/u/u-486rk2w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="tn5-embbr"/><path class="uek50cowu"/><path class="zv833g55c"/><path class="u-486rk2w"/></g>`,
		"fallback": "biskit:receipt-discount-2",
	});
}

export default Component;
