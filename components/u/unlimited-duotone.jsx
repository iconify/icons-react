import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/anvbe78wv.css';
import '../../css/y/ylz5aut-d.css';
import '../../css/a/a_iqcq3nv.css';
import '../../css/c/cvf0-s3jv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="anvbe78wv"/><path class="ylz5aut-d"/><path class="a_iqcq3nv"/></g><path class="cvf0-s3jv"/></g>`,
		"fallback": "fmicon:unlimited-duotone",
	});
}

export default Component;
