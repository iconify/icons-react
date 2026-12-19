import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/c/cdpri2btx.css';
import '../../css/e/e8puu1biv.css';
import '../../css/c/c59_26rxs.css';
import '../../css/n/n28c2xbxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="cdpri2btx"/><path class="e8puu1biv"/><path class="c59_26rxs"/><path class="n28c2xbxo"/></g>`,
		"fallback": "fmicon:subtitle-twotone",
	});
}

export default Component;
