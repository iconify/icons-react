import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p5v7-jboa.css';
import '../../css/i/i2flrachx.css';
import '../../css/q/q-kaihbnj.css';
import '../../css/n/n5-s8jc-y.css';
import '../../css/z/zlwqbjuuo.css';
import '../../css/r/rva_m3bde.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="p5v7-jboa"/><path class="i2flrachx"/><path class="q-kaihbnj wm-shine"/><path class="n5-s8jc-y"/><path class="zlwqbjuuo"/><path class="rva_m3bde"/></g>`,
		"fallback": "withicons-kawaii:hand-grab",
	});
}

export default Component;
