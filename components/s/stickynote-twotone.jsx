import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bkqflubgu.css';
import '../../css/p/psp21lhhm.css';
import '../../css/q/q-1okdbkr.css';
import '../../css/z/zha982b0i.css';
import '../../css/n/n8hbtmv7m.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bkqflubgu"/><path class="psp21lhhm"/><path class="q-1okdbkr"/><path class="zha982b0i"/><path class="n8hbtmv7m"/><path class="tx4j8cbuu"/></g>`,
		"fallback": "fmicon:stickynote-twotone",
	});
}

export default Component;
