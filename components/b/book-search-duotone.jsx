import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/joco0pb4p.css';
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
		"content": `<g class="dt0cm9dhy"><path class="joco0pb4p"/><path class="quqxx_bvb"/><path class="a5e4ytbme"/><path class="hysqbct0q"/><path class="i5ctgrq3h"/><path class="quqxx_bvb"/></g>`,
		"fallback": "kineticons:book-search-duotone",
	});
}

export default Component;
