import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kf64mebyu.css';
import '../../css/y/y_-sz_b4n.css';
import '../../css/f/fbcn0-csa.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="kf64mebyu"/><path class="wm-k y_-sz_b4n"/><path class="fbcn0-csa wm-a"/><path class="wm-deco wo89xnbgv"/></g>`,
		"fallback": "withicons-kawaii:microscope",
	});
}

export default Component;
