import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/f519jndqv.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/a/a8wk8_btb.css';
import '../../css/n/n4fpe_2_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="f519jndqv"/><path class="ur4hvhm8g"/><path class="a8wk8_btb"/><path class="n4fpe_2_v"/></g>`,
		"fallback": "fmicon:document-text-2-broken",
	});
}

export default Component;
