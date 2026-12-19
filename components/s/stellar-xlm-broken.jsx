import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/r4_1_4dut.css';
import '../../css/y/ypdu48bvw.css';
import '../../css/e/emfhpabec.css';
import '../../css/f/fvj5hqbqf.css';
import '../../css/s/sp0wl-b6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="r4_1_4dut"/><path class="ypdu48bvw"/><path class="emfhpabec"/><path class="fvj5hqbqf"/><path class="sp0wl-b6v"/></g>`,
		"fallback": "fmicon:stellar-xlm-broken",
	});
}

export default Component;
