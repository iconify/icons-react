import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mpqdqb5zd.css';
import '../../css/v/vpt066koo.css';
import '../../css/p/pejvi_t2c.css';
import '../../css/b/bxa1b1bso.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mpqdqb5zd"/><path class="vpt066koo"/><path class="pejvi_t2c"/><path class="bxa1b1bso"/></g>`,
		"fallback": "kineticons:gallery-horizontal-end-filled",
	});
}

export default Component;
