import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tc5vdcb_m.css';
import '../../css/t/txzn8zvkz.css';
import '../../css/f/fhw4705sx.css';
import '../../css/x/xmtl4hb_r.css';
import '../../css/p/p9phqntgn.css';
import '../../css/e/ekszs2dti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="tc5vdcb_m wm-k"/><path class="txzn8zvkz wm-k"/><path class="fhw4705sx wm-k"/><path class="wm-a xmtl4hb_r"/><path class="p9phqntgn wm-a"/><path class="ekszs2dti wm-a"/></g>`,
		"fallback": "withicons-anime:move-diagonal",
	});
}

export default Component;
