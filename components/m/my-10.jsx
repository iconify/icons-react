import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/r/r4uaaccdm.css';
import '../../css/c/c-6eg-l0p.css';
import '../../css/n/nkta8hlao.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="r4uaaccdm"/><path class="c-6eg-l0p"/><path class="nkta8hlao"/></g>`,
		"fallback": "circle-flags:my-10",
	});
}

export default Component;
