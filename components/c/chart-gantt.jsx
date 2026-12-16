import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/n/napi9kbkh.css';
import '../../css/y/yn9qncb9z.css';
import '../../css/c/cw1vkmbqi.css';
import '../../css/u/upqphql2z.css';
import '../../css/k/klzcy0ogc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="napi9kbkh"/><path class="wm-shine yn9qncb9z"/><path class="cw1vkmbqi wm-k"/><path class="upqphql2z wm-a"/><path class="klzcy0ogc wm-deco"/></g>`,
		"fallback": "withicons-kawaii:chart-gantt",
	});
}

export default Component;
