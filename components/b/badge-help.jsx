import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tpyh8vb5n.css';
import '../../css/l/lfavv2b3k.css';
import '../../css/h/hooc3vbcx.css';
import '../../css/x/xz47vcc5v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="tpyh8vb5n"/><path class="lfavv2b3k wm-shine"/><path class="hooc3vbcx wm-k"/><path class="wm-a xz47vcc5v"/></g>`,
		"fallback": "withicons-kawaii:badge-help",
	});
}

export default Component;
