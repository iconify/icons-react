import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/e/exmqpbbns.css';
import '../../css/n/n8_tevqzc.css';
import '../../css/a/aijpejo_v.css';
import '../../css/b/bddmisbia.css';
import '../../css/e/eakq9h2ub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="exmqpbbns"/><path class="n8_tevqzc wm-shine"/><path class="aijpejo_v wm-k"/><path class="bddmisbia wm-a"/><path class="eakq9h2ub wm-deco"/></g>`,
		"fallback": "withicons-kawaii:utensils-crossed",
	});
}

export default Component;
