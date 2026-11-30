import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u5wmu6hoi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/k/kghw9cbfr.css';
import '../../css/m/mcd1xobeq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u5wmu6hoi"/><path class="boz1ay-3b"/><path class="kghw9cbfr"/><path class="mcd1xobeq"/></g>`,
		"fallback": "kineticons:file-search-corner",
	});
}

export default Component;
