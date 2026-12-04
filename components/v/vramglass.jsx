import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e-hqx1bso.css';
import '../../css/d/du5469dnm.css';
import '../../css/r/rehlcvbuq.css';

const viewBox = {"width":320,"height":320};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="e-hqx1bso"><rect class="du5469dnm"/><path class="rehlcvbuq"/></g>`,
		"fallback": "thesvg-color:vramglass",
	});
}

export default Component;
