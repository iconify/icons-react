import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/f/foxndxzso.css';
import '../../css/m/m8qmwccqb.css';
import '../../css/i/in3lnybjv.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="foxndxzso"/><path class="m8qmwccqb"/><path class="in3lnybjv"/></g>`,
		"fallback": "circle-flags:br-ba",
	});
}

export default Component;
