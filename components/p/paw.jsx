import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uxvn1feeg.css';
import '../../css/x/xv5nn5b8m.css';
import '../../css/p/p1l3-tb7c.css';
import '../../css/e/ekag3_6ka.css';
import '../../css/d/d4g9tmhjl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uxvn1feeg"/><path class="xv5nn5b8m"/><path class="p1l3-tb7c"/><path class="ekag3_6ka"/><path class="d4g9tmhjl"/></g>`,
		"fallback": "kubai-line:paw",
	});
}

export default Component;
