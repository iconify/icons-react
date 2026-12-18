import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/z/zviqeabxx.css';
import '../../css/c/cf32pvfhi.css';
import '../../css/r/r60-w0pvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGf2ZWHePN" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="zviqeabxx"/></mask></defs><g mask="url(#SVGf2ZWHePN)"><path class="cf32pvfhi"/></g><path class="r60-w0pvm"/></g>`,
		"fallback": "kubai-line:messages-square",
	});
}

export default Component;
