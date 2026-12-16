import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/s6q27qb3v.css';
import '../../css/i/ia3xdqbsn.css';
import '../../css/t/tsi161bqh.css';
import '../../css/c/c8vzifbmc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="s6q27qb3v"/><path class="ia3xdqbsn wm-k"/><path class="tsi161bqh wm-a"/><path class="c8vzifbmc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-scatter",
	});
}

export default Component;
