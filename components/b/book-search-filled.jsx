import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z9smx-dav.css';
import '../../css/q/qfecc_w5a.css';
import '../../css/q/quqxx_bvb.css';
import '../../css/a/a5e4ytbme.css';
import '../../css/h/hysqbct0q.css';
import '../../css/i/i5ctgrq3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="z9smx-dav"/><path class="qfecc_w5a"/><path class="quqxx_bvb"/><path class="a5e4ytbme"/><path class="hysqbct0q"/><path class="i5ctgrq3h"/></g>`,
		"fallback": "kineticons:book-search-filled",
	});
}

export default Component;
