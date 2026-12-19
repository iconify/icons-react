import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n5lthsbma.css';
import '../../css/b/bval5vn0a.css';
import '../../css/v/vhwjgtp8v.css';
import '../../css/z/z1qjd9lhf.css';
import '../../css/t/t0jv43-do.css';
import '../../css/g/gqb75vb3b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n5lthsbma"/><path class="bval5vn0a"/><path class="vhwjgtp8v"/></g><path class="z1qjd9lhf"/><path class="t0jv43-do"/><path class="gqb75vb3b"/></g>`,
		"fallback": "fmicon:crown-2-duotone",
	});
}

export default Component;
