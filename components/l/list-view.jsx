import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/b/bnau3sywo.css';
import '../../css/f/fp5x8k6hw.css';
import '../../css/l/lo0lrpavt.css';
import '../../css/e/eh0i4ibdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="bnau3sywo"/><path class="fp5x8k6hw"/><path class="lo0lrpavt"/><path class="eh0i4ibdi"/></g>`,
		"fallback": "kubai-line:list-view",
	});
}

export default Component;
