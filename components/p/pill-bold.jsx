import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/o/onx4f3eps.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k-us30byz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGr0jYZbwq" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="onx4f3eps"/></mask><g mask="url(#SVGr0jYZbwq)" class="ft5dv1b6b"><path class="k-us30byz"/></g>`,
		"fallback": "fmicon:pill-bold",
	});
}

export default Component;
