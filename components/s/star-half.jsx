import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/i-bllxbpn.css';
import '../../css/w/wis7n6bba.css';
import '../../css/x/x9_0q9g1h.css';
import '../../css/m/mbpn4qvsd.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="i-bllxbpn"/><path class="wis7n6bba wm-shine"/><path class="wm-k x9_0q9g1h"/><path class="mbpn4qvsd wm-a"/><path class="w49ngccqq wm-deco"/></g>`,
		"fallback": "withicons-kawaii:star-half",
	});
}

export default Component;
