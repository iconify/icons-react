import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5v0_v7rf.css';
import '../../css/z/zslkv2b1n.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f5v0_v7rf"/><path class="zslkv2b1n"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`,
		"fallback": "fmicon:recovery-convert",
	});
}

export default Component;
