import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jkaoz-ewz.css';
import '../../css/q/qgqm2kbgn.css';
import '../../css/c/c20v_3bah.css';
import '../../css/m/m4uzoyrvc.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/y/yoxborbpf.css';
import '../../css/l/lcnqkxb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jkaoz-ewz"/><path class="qgqm2kbgn"/><path class="c20v_3bah"/><path class="m4uzoyrvc"/><g class="fj-6xh4wb"><path class="yoxborbpf"/><path class="lcnqkxb8x"/></g></g>`,
		"fallback": "fmicon:card-edit-twotone",
	});
}

export default Component;
