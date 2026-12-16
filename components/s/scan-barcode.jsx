import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sge0bhsbh.css';
import '../../css/l/lo5jb7bkp.css';
import '../../css/x/xsuqx7b4e.css';
import '../../css/h/h68sv62hz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="sge0bhsbh"/><path class="lo5jb7bkp wm-k"/><path class="wm-a xsuqx7b4e"/><path class="h68sv62hz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:scan-barcode",
	});
}

export default Component;
