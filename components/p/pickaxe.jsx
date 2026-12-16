import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/cmxbo4rhz.css';
import '../../css/w/w2qp_w9yy.css';
import '../../css/n/nupfib8st.css';
import '../../css/c/cbcm9dmpe.css';
import '../../css/a/a5x4lyb-c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="cmxbo4rhz wm-shadow"/><path class="w2qp_w9yy wm-shadow"/><path class="nupfib8st"/><path class="cbcm9dmpe"/><path class="a5x4lyb-c"/></g>`,
		"fallback": "withicons-brutal:pickaxe",
	});
}

export default Component;
