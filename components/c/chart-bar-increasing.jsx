import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jjte1tbhr.css';
import '../../css/z/zjlmm7bun.css';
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
		"content": `<g class="dkv48acbf"><path class="jjte1tbhr"/><path class="wm-k zjlmm7bun"/><path class="nf5yp-bgy wm-a"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-bar-increasing",
	});
}

export default Component;
