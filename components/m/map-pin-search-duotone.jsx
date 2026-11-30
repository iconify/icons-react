import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/in6frnj0y.css';
import '../../css/u/ul95ky88d.css';
import '../../css/g/g-kmxqb-l.css';
import '../../css/n/n73pbuwgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="in6frnj0y"/><path class="ul95ky88d"/><path class="g-kmxqb-l"/><path class="n73pbuwgr"/></g>`,
		"fallback": "kineticons:map-pin-search-duotone",
	});
}

export default Component;
