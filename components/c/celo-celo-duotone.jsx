import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dj0q0jbtt.css';
import '../../css/c/coivgdbir.css';
import '../../css/a/amshyab5i.css';
import '../../css/d/dha6u8bza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dj0q0jbtt"/><path class="coivgdbir"/></g><path class="amshyab5i"/><path class="dha6u8bza"/></g>`,
		"fallback": "fmicon:celo-celo-duotone",
	});
}

export default Component;
