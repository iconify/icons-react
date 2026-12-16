import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b0bybdnji.css';
import '../../css/a/a8h6k6eyz.css';
import '../../css/h/hnx-um_7s.css';
import '../../css/z/z1nyakr2i.css';
import '../../css/v/v-dzpkwlt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="b0bybdnji"/><path class="a8h6k6eyz wm-s"/><path class="hnx-um_7s"/><path class="z1nyakr2i"/><path class="v-dzpkwlt wm-a"/></g>`,
		"fallback": "withicons:package-search-duo",
	});
}

export default Component;
