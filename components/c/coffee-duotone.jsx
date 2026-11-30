import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/s1su97b4v.css';
import '../../css/e/ekpv52oqp.css';
import '../../css/z/zgs4a_b1f.css';
import '../../css/x/xnfs1n9nd.css';
import '../../css/x/xrs7zab8p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="s1su97b4v"/><path class="ekpv52oqp"/><path class="zgs4a_b1f"/><path class="xnfs1n9nd"/><path class="xrs7zab8p"/></g>`,
		"fallback": "kineticons:coffee-duotone",
	});
}

export default Component;
