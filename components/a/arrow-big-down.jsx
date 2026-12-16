import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iruafvoze.css';
import '../../css/r/rwo60td4y.css';
import '../../css/n/nam5f8bew.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iruafvoze"/><path class="rwo60td4y wm-shine"/><path class="nam5f8bew"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:arrow-big-down",
	});
}

export default Component;
