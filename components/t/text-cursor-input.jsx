import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/p/p4x45kwcs.css';
import '../../css/a/arzy0ccdy.css';
import '../../css/s/sd9l6ac6u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGYVDvSWXe" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="p4x45kwcs"/></mask></defs><g mask="url(#SVGYVDvSWXe)"><path class="arzy0ccdy"/></g><path class="sd9l6ac6u"/></g>`,
		"fallback": "kubai-line:text-cursor-input",
	});
}

export default Component;
