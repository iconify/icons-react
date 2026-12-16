import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/xxy4eau_a.css';
import '../../css/u/uujgzzyfl.css';
import '../../css/k/koc-8nbnm.css';
import '../../css/v/v0-uvibix.css';
import '../../css/p/p50sewmbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow xxy4eau_a"/><path class="uujgzzyfl wm-shadow"/><path class="koc-8nbnm"/><path class="v0-uvibix"/><path class="p50sewmbo"/></g>`,
		"fallback": "withicons-brutal:file-badge",
	});
}

export default Component;
