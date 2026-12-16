import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/e090zebhe.css';
import '../../css/t/tqqt4sfie.css';
import '../../css/l/l4eb2nngz.css';
import '../../css/s/s4guqebak.css';
import '../../css/i/i49wp7b0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="e090zebhe"/><path class="tqqt4sfie wm-shine"/><path class="l4eb2nngz wm-k"/><path class="s4guqebak wm-a"/><path class="i49wp7b0m wm-deco"/></g>`,
		"fallback": "withicons-kawaii:library",
	});
}

export default Component;
