import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/q/qxs_o5r3x.css';
import '../../css/p/pagyg9b3q.css';
import '../../css/l/l7x4eacxc.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><circle class="qxs_o5r3x"/><circle class="pagyg9b3q"/><circle class="l7x4eacxc"/></g>`,
		"fallback": "circle-flags:jp-47",
	});
}

export default Component;
