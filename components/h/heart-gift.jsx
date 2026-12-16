import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lfxcz6bwc.css';
import '../../css/s/svm790yja.css';
import '../../css/c/cfjxwyj8t.css';
import '../../css/g/g9xb_zbsy.css';
import '../../css/l/lbm6l0zvx.css';
import '../../css/v/vink6xbgh.css';
import '../../css/y/ygp-2ybmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="lfxcz6bwc"/><path class="svm790yja"/><path class="cfjxwyj8t wm-shine"/><path class="g9xb_zbsy wm-k"/><path class="lbm6l0zvx wm-a"/><path class="vink6xbgh wm-s"/><path class="wm-deco ygp-2ybmo"/></g>`,
		"fallback": "withicons-kawaii:heart-gift",
	});
}

export default Component;
