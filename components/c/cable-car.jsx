import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/biudutb8w.css';
import '../../css/l/ln1x4wb9p.css';
import '../../css/k/k5ka3vbav.css';
import '../../css/s/s_qhnpvar.css';
import '../../css/v/v-nn38bch.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="biudutb8w wm-k"/><rect class="ln1x4wb9p wm-k"/><rect class="k5ka3vbav wm-k"/><rect class="s_qhnpvar wm-k"/><path class="v-nn38bch wm-k"/></g>`,
		"fallback": "withicons:cable-car",
	});
}

export default Component;
