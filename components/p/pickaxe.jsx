import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x9t75_v4j.css';
import '../../css/b/b4kml0b-j.css';
import '../../css/p/p_d_73bno.css';
import '../../css/w/w1-mqk_9f.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="x9t75_v4j"/><path class="b4kml0b-j wm-shine"/><path class="p_d_73bno wm-k"/><path class="w1-mqk_9f wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pickaxe",
	});
}

export default Component;
