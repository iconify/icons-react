import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zh7c7wbgu.css';
import '../../css/i/i_8ud-b8d.css';
import '../../css/c/cp_alsbmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zh7c7wbgu"/><path class="i_8ud-b8d"/><path class="cp_alsbmm"/></g>`,
		"fallback": "fmicon:lamp-essetional-twotone",
	});
}

export default Component;
