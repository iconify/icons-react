import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/en5vven0w.css';
import '../../css/z/zslkv2b1n.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="en5vven0w"/><path class="zslkv2b1n"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`,
		"fallback": "fmicon:recovery-convert-twotone",
	});
}

export default Component;
