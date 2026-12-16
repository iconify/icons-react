import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/q/q0vi-9eru.css';
import '../../css/m/m19kmtbbu.css';
import '../../css/n/nf5yp-bgy.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="q0vi-9eru"/><path class="m19kmtbbu wm-k"/><path class="nf5yp-bgy wm-a"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-bar-horizontal",
	});
}

export default Component;
