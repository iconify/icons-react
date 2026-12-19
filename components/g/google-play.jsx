import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/i/i9701bbnf.css';
import '../../css/u/urzi3xbvi.css';
import '../../css/a/a1dpacbuc.css';
import '../../css/s/s6zs1gg5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="i9701bbnf"/><path class="urzi3xbvi"/><path class="a1dpacbuc"/><path class="s6zs1gg5f"/></g>`,
		"fallback": "fmicon:google-play",
	});
}

export default Component;
