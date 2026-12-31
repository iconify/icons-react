import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/q/qd9jzo8ov.css';
import '../../css/m/mywbvizrh.css';
import '../../css/u/u65e-e3al.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="qd9jzo8ov"/><path class="mywbvizrh"/><path class="u65e-e3al"/></g>`,
		"fallback": "circle-flags:ca-nl",
	});
}

export default Component;
