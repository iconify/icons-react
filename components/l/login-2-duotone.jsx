import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/odwh0_bvy.css';
import '../../css/m/mpz3dtb5n.css';
import '../../css/g/gjascez-z.css';
import '../../css/n/n75n-nbpd.css';
import '../../css/o/ok0bm2bjw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="odwh0_bvy"/><path class="mpz3dtb5n"/></g><path class="gjascez-z"/><path class="n75n-nbpd"/><path class="ok0bm2bjw"/></g>`,
		"fallback": "fmicon:login-2-duotone",
	});
}

export default Component;
