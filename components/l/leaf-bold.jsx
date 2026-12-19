import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fng6irbns.css';
import '../../css/w/wei7g2b2h.css';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f_7o5cbfl.css';
import '../../css/l/lz_63ebms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGVGKKme9H" width="24" height="24" x="0" y="0" maskUnits="userSpaceOnUse"><rect class="fng6irbns"/><path class="wei7g2b2h"/></mask><g class="ft5dv1b6b"><g mask="url(#SVGVGKKme9H)"><path class="f_7o5cbfl"/></g><path class="lz_63ebms"/></g>`,
		"fallback": "fmicon:leaf-bold",
	});
}

export default Component;
