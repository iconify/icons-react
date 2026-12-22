import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/ui8f_vc8r.css';
import '../../css/p/phacpsejs.css';
import '../../css/k/kkyyzccjz.css';
import '../../css/x/xtghtyj2j.css';
import '../../css/x/xymk7h8ly.css';
import '../../css/p/p2oc5kbbz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ui8f_vc8r"/><path class="phacpsejs"/><path class="kkyyzccjz"/><path class="xtghtyj2j"/><path class="xymk7h8ly"/><path class="p2oc5kbbz"/></g>`,
		"fallback": "matita:contact",
	});
}

export default Component;
