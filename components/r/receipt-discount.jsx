import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p-km91b9a.css';
import '../../css/h/h_1h04brn.css';
import '../../css/z/zfxy5eb-e.css';
import '../../css/y/yt__j7b1z.css';
import '../../css/i/i3sjdqqdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="p-km91b9a"/><path class="h_1h04brn"/><path class="zfxy5eb-e"/><path class="yt__j7b1z"/><path class="i3sjdqqdq"/></g>`,
		"fallback": "biskit:receipt-discount",
	});
}

export default Component;
