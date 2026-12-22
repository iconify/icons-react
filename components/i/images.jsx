import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/ts2i3yb1x.css';
import '../../css/l/lpryu24cz.css';
import '../../css/d/d4gixsguh.css';
import '../../css/c/cn6zwwbuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ts2i3yb1x"/><path class="lpryu24cz"/><path class="d4gixsguh"/><path class="cn6zwwbuw"/></g>`,
		"fallback": "matita:images",
	});
}

export default Component;
