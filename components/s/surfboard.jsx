import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fo6m38onn.css';
import '../../css/m/mp5g2ohfx.css';
import '../../css/m/m55bab-hu.css';
import '../../css/s/sio_wybwb.css';
import '../../css/h/hs00lcb1q.css';
import '../../css/r/r6vxu8bxv.css';
import '../../css/t/tjjlw8b2z.css';
import '../../css/c/c716p7bxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fo6m38onn wm-shadow"/><path class="mp5g2ohfx wm-k"/><path class="m55bab-hu wm-k"/><path class="sio_wybwb wm-k"/><path class="hs00lcb1q wm-k"/><path class="r6vxu8bxv wm-shine"/><path class="tjjlw8b2z wm-k"/><path class="c716p7bxy wm-a"/>`,
		"fallback": "withicons-plush:surfboard",
	});
}

export default Component;
