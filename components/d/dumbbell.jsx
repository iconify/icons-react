import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k_vx5zu1x.css';
import '../../css/u/unzb-4sqy.css';
import '../../css/b/b572__8fz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="k_vx5zu1x"/><path class="unzb-4sqy"/><path class="b572__8fz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:dumbbell",
	});
}

export default Component;
