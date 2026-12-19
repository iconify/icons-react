import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/o/ocp1bobua.css';
import '../../css/w/w23e68btw.css';
import '../../css/f/fvtp019ch.css';
import '../../css/z/zq4d07qow.css';
import '../../css/w/wx6bmbblq.css';
import '../../css/g/g3agnhrei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="ocp1bobua"/><path class="w23e68btw"/></g><path class="fvtp019ch"/><path class="zq4d07qow"/><path class="wx6bmbblq"/><path class="g3agnhrei"/></g>`,
		"fallback": "fmicon:profile-delete-duotone",
	});
}

export default Component;
