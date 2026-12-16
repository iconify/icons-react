import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/l09831bjg.css';
import '../../css/a/arksnfbut.css';
import '../../css/l/ltx8_vfty.css';
import '../../css/d/dapw94thi.css';
import '../../css/k/kie788biz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="l09831bjg"/><path class="arksnfbut wm-shine"/><path class="ltx8_vfty wm-k"/><path class="dapw94thi wm-a"/><path class="kie788biz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:dna",
	});
}

export default Component;
