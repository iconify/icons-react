import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/p/pxta_cj_z.css';
import '../../css/k/kulhskbey.css';
import '../../css/e/eoqphyb2h.css';
import '../../css/x/xgbftbunn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="pxta_cj_z"/><path class="kulhskbey"/><path class="eoqphyb2h"/><path class="xgbftbunn"/></g>`,
		"fallback": "circle-flags:my-12",
	});
}

export default Component;
