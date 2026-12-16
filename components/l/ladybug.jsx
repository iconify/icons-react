import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/ksl0jbbcr.css';
import '../../css/e/ekgamib-y.css';
import '../../css/a/ahuwk2bpi.css';
import '../../css/k/kjc1fmbmb.css';
import '../../css/w/wo89xnbgv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="ksl0jbbcr"/><path class="ekgamib-y wm-shine"/><path class="ahuwk2bpi wm-k"/><path class="kjc1fmbmb wm-a"/><path class="wm-deco wo89xnbgv"/></g>`,
		"fallback": "withicons-kawaii:ladybug",
	});
}

export default Component;
