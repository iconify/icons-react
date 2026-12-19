import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/c/cckgtvz9u.css';
import '../../css/z/ziadw2b_o.css';
import '../../css/d/dfcozrntn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="klpatrehb"/><path class="cckgtvz9u"/><path class="ziadw2b_o"/><path class="dfcozrntn"/></g>`,
		"fallback": "fmicon:receipt-disscount-twotone",
	});
}

export default Component;
