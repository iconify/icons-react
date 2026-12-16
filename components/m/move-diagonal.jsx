import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k7bap9sjs.css';
import '../../css/d/dmcxpw80g.css';
import '../../css/y/ygp-2ybmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="k7bap9sjs wm-k"/><path class="dmcxpw80g wm-a"/><path class="wm-deco ygp-2ybmo"/></g>`,
		"fallback": "withicons-kawaii:move-diagonal",
	});
}

export default Component;
