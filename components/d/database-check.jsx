import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y92u-wd_w.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/w/w__u4_o4n.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y92u-wd_w"/><path class="s-xpyac_b"/><path class="w__u4_o4n"/><path class="muj6r6b8x"/></g>`,
		"fallback": "kubai-line:database-check",
	});
}

export default Component;
