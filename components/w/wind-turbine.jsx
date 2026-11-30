import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/w_yl353jw.css';
import '../../css/k/kscvqvawa.css';
import '../../css/g/gn6c4by4a.css';
import '../../css/h/hn605ibni.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGj8AAFUoc" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="w_yl353jw"/></mask></defs><g mask="url(#SVGj8AAFUoc)" transform="translate(-.664 -.664)scale(1.083)"><path class="kscvqvawa"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="gn6c4by4a"/><path transform="translate(-.664 -.664)scale(1.083)" class="hn605ibni"/></g>`,
		"fallback": "kubai-duotone:wind-turbine",
	});
}

export default Component;
