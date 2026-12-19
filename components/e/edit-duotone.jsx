import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u-gmq0bwe.css';
import '../../css/t/t5cm36bpd.css';
import '../../css/l/lykv9eo9e.css';
import '../../css/s/s52j3bcpv.css';
import '../../css/f/f5ffidtca.css';
import '../../css/z/z-9wrkxvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u-gmq0bwe"/><path class="t5cm36bpd"/><path class="lykv9eo9e"/></g><path class="s52j3bcpv"/><path class="f5ffidtca"/><path class="z-9wrkxvg"/></g>`,
		"fallback": "fmicon:edit-duotone",
	});
}

export default Component;
