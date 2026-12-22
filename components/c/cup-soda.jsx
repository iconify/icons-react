import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/g78bgqbka.css';
import '../../css/w/wjs6unblc.css';
import '../../css/y/yluuo02fc.css';
import '../../css/h/hdob0ebuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="g78bgqbka"/><path class="wjs6unblc"/><path class="yluuo02fc"/><path class="hdob0ebuf"/></g>`,
		"fallback": "matita:cup-soda",
	});
}

export default Component;
