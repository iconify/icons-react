import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cwg-m77qa.css';
import '../../css/o/oxnito9xt.css';
import '../../css/l/l9kaugbeh.css';
import '../../css/h/havg4kbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cwg-m77qa"/><path class="oxnito9xt"/></g><path class="l9kaugbeh"/><path class="havg4kbbe"/></g>`,
		"fallback": "fmicon:lovely-duotone",
	});
}

export default Component;
