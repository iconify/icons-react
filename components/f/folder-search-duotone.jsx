import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b6ii-fb3l.css';
import '../../css/s/srjde3olc.css';
import '../../css/y/y5gsydb2d.css';
import '../../css/b/bd4o-q5fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b6ii-fb3l"/><path class="srjde3olc"/><path class="y5gsydb2d"/><path class="bd4o-q5fz"/><path class="srjde3olc"/></g>`,
		"fallback": "kineticons:folder-search-duotone",
	});
}

export default Component;
