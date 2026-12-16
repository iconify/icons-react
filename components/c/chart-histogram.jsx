import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m613xubfz.css';
import '../../css/j/j4mh-hb5p.css';
import '../../css/h/hmb09tknu.css';
import '../../css/o/oyl21voql.css';
import '../../css/l/layjstbkc.css';
import '../../css/m/m488a_bvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="m613xubfz wm-shadow"/><path class="j4mh-hb5p wm-shadow"/><path class="hmb09tknu"/><path class="oyl21voql"/><path class="layjstbkc"/><path class="m488a_bvz"/></g>`,
		"fallback": "withicons-brutal:chart-histogram",
	});
}

export default Component;
