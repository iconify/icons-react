import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nng3fwwhp.css';
import '../../css/s/sokvoklly.css';
import '../../css/x/x6yqsmk_f.css';
import '../../css/c/cm8pgab5i.css';
import '../../css/y/yzp7_2b0h.css';
import '../../css/z/zr14nbcij.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nng3fwwhp"/><path class="sokvoklly"/><path class="x6yqsmk_f"/><circle class="cm8pgab5i"/><circle class="yzp7_2b0h"/><path class="zr14nbcij"/></g>`,
		"fallback": "nodo:cow",
	});
}

export default Component;
