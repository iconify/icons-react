import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/w/w4k3jgb3z.css';
import '../../css/c/c7coz3bls.css';
import '../../css/p/phuuf5bby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGTk2CMehO" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="w4k3jgb3z"/></mask></defs><g mask="url(#SVGTk2CMehO)"><path class="c7coz3bls"/></g><path class="phuuf5bby"/></g>`,
		"fallback": "kubai-line:rewind",
	});
}

export default Component;
