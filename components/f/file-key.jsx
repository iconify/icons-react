import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/co60uzb7t.css';
import '../../css/y/yvcpq5_xr.css';
import '../../css/y/y4twfebvz.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/x/xvkq802fh.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="co60uzb7t"/><path class="yvcpq5_xr"/><path class="wm-shine y4twfebvz"/><path class="qc2vc9rsq wm-k"/><path class="wm-a xvkq802fh"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-key",
	});
}

export default Component;
