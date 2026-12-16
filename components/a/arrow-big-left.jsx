import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/er43uykgn.css';
import '../../css/k/kstg-1bbk.css';
import '../../css/k/kqzevqbmi.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="er43uykgn"/><path class="kstg-1bbk wm-shine"/><path class="kqzevqbmi"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:arrow-big-left",
	});
}

export default Component;
