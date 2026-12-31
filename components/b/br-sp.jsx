import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/e/ed0a0yb-h.css';
import '../../css/l/lf6t-b68a.css';
import '../../css/n/nvtazl0-c.css';
import '../../css/w/wbtbuga1x.css';
import '../../css/e/exmwn7vqb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="ed0a0yb-h"/><path class="lf6t-b68a"/><circle class="nvtazl0-c"/><path class="wbtbuga1x"/><path class="exmwn7vqb"/></g>`,
		"fallback": "circle-flags:br-sp",
	});
}

export default Component;
