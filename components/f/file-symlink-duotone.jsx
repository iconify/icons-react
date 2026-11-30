import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ilc1ihbcl.css';
import '../../css/y/y1y57nigd.css';
import '../../css/i/i-pl8t-7a.css';
import '../../css/u/u_cedqbzi.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/u/u45s2j4gf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ilc1ihbcl"/><path class="y1y57nigd"/><path class="i-pl8t-7a"/><path class="u_cedqbzi"/><path class="boz1ay-3b"/><path class="u45s2j4gf"/></g>`,
		"fallback": "kineticons:file-symlink-duotone",
	});
}

export default Component;
