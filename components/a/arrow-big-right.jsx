import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/y/yksittb7p.css';
import '../../css/a/acjecbp6k.css';
import '../../css/x/xwqbglbmg.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="yksittb7p"/><path class="acjecbp6k wm-shine"/><path class="xwqbglbmg"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:arrow-big-right",
	});
}

export default Component;
