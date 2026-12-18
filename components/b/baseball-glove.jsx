import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cn8fx-byi.css';
import '../../css/q/qwqcoub9y.css';
import '../../css/z/zc5z7z92b.css';
import '../../css/p/pcx6iib9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cn8fx-byi"/><rect class="qwqcoub9y"/><circle class="zc5z7z92b"/><path class="pcx6iib9a"/></g>`,
		"fallback": "nodo:baseball-glove",
	});
}

export default Component;
