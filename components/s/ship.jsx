import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/ak10n3bta.css';
import '../../css/v/vwjphrbly.css';
import '../../css/x/x4jxn8b_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ak10n3bta"/><path class="vwjphrbly"/><path class="x4jxn8b_m"/></g>`,
		"fallback": "kubai-line:ship",
	});
}

export default Component;
