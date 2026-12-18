import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq81c711k.css';
import '../../css/z/zv24hurld.css';
import '../../css/m/m0dfav6ke.css';
import '../../css/q/qvcy8r_jg.css';
import '../../css/i/ide3kxfqo.css';
import '../../css/z/zm_qyhbuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qq81c711k"/><path class="zv24hurld"/><path class="m0dfav6ke"/><path class="qvcy8r_jg"/><path class="ide3kxfqo"/><path class="zm_qyhbuj"/></g>`,
		"fallback": "biskit:wardrobe",
	});
}

export default Component;
