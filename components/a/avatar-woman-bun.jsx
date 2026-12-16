import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hgcxjebbo.css';
import '../../css/k/k_yzbeqck.css';
import '../../css/j/jh9mgio8s.css';
import '../../css/u/uctran2lf.css';
import '../../css/i/i83u6zdug.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hgcxjebbo"/><path class="k_yzbeqck"/><path class="jh9mgio8s wm-shine"/><path class="uctran2lf wm-k"/><path class="i83u6zdug wm-a"/></g>`,
		"fallback": "withicons-kawaii:avatar-woman-bun",
	});
}

export default Component;
