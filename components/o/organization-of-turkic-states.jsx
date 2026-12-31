import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/p/p7_h1bcez.css';
import '../../css/l/l90ta0byx.css';
import '../../css/f/fnjjy2b9f.css';
import '../../css/i/ipzbx3i4m.css';
import '../../css/t/trwe-71al.css';
import '../../css/h/hmyhng2lw.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><path class="p7_h1bcez"/><path class="l90ta0byx"/><path class="fnjjy2b9f"/><circle class="ipzbx3i4m"/><circle class="trwe-71al"/><path class="hmyhng2lw"/></g>`,
		"fallback": "circle-flags:organization-of-turkic-states",
	});
}

export default Component;
