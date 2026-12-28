import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/srq6p5b9s.css';
import '../../css/w/w0dob_b-r.css';
import '../../css/z/z3l6-lboi.css';
import '../../css/m/m3zoo6n_o.css';
import '../../css/r/r4y65bc8f.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="srq6p5b9s"/><circle class="w0dob_b-r"/><circle class="z3l6-lboi"/><circle class="m3zoo6n_o"/><path class="r4y65bc8f"/>`,
		"fallback": "flag:tn-1x1",
	});
}

export default Component;
