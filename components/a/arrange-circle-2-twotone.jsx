import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/i/i6h_i6goy.css';
import '../../css/a/a6292eb_s.css';
import '../../css/a/a0-3j6bru.css';
import '../../css/c/cddfoacna.css';
import '../../css/e/ey-iqibqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="fj-6xh4wb"><path class="i6h_i6goy"/><path class="a6292eb_s"/><path class="a0-3j6bru"/><path class="cddfoacna"/></g><path class="ey-iqibqg"/></g>`,
		"fallback": "fmicon:arrange-circle-2-twotone",
	});
}

export default Component;
