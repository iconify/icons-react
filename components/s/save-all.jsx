import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/brnw3yb8d.css';
import '../../css/i/iti46pajo.css';
import '../../css/z/zbn4oqbvh.css';
import '../../css/e/e7m383bje.css';
import '../../css/n/nu5k4vbtc.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="brnw3yb8d"/><path class="iti46pajo"/><path class="wm-shine zbn4oqbvh"/><path class="e7m383bje wm-k"/><path class="nu5k4vbtc wm-a"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:save-all",
	});
}

export default Component;
