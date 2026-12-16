import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cygf_7btp.css';
import '../../css/o/owcm5qr8b.css';
import '../../css/v/vf4v90byg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cygf_7btp wm-k"/><path class="owcm5qr8b wm-a"/><path class="vf4v90byg wm-deco"/></g>`,
		"fallback": "withicons-kawaii:a-arrow-up",
	});
}

export default Component;
