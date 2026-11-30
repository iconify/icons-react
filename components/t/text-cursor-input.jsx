import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/y/y6stoyw0f.css';
import '../../css/r/r609bnbrv.css';
import '../../css/w/wx32c0c1n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGuaewnb1v" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="y6stoyw0f"/></mask></defs><g mask="url(#SVGuaewnb1v)"><path class="r609bnbrv"/></g><path class="wx32c0c1n"/></g>`,
		"fallback": "kubai-line:text-cursor-input",
	});
}

export default Component;
