import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/o-hqjbbne.css';
import '../../css/i/ikya39bgc.css';
import '../../css/c/c0--7dkir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGxitCYbQg" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="o-hqjbbne"/></mask></defs><g mask="url(#SVGxitCYbQg)"><path class="ikya39bgc"/></g><path class="c0--7dkir"/></g>`,
		"fallback": "kubai-line:speaker-off",
	});
}

export default Component;
