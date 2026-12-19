import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/b/bxyl7_o5r.css';
import '../../css/q/qqlrgcc7b.css';
import '../../css/w/wwwxobcka.css';
import '../../css/s/s8iunibhi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="klpatrehb"/><path class="bxyl7_o5r"/><path class="qqlrgcc7b"/><path class="wwwxobcka"/><path class="s8iunibhi"/></g>`,
		"fallback": "fmicon:receipt-2-twotone",
	});
}

export default Component;
