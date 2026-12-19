import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/i8335ixsh.css';
import '../../css/e/ec1k3mgqb.css';
import '../../css/b/b-2105bwi.css';
import '../../css/r/rdselko2b.css';
import '../../css/o/oawml0uxs.css';
import '../../css/n/nhp0nusji.css';
import '../../css/r/r4mbiqbrr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="i8335ixsh"/><path class="ec1k3mgqb"/></g><path class="b-2105bwi"/><path class="rdselko2b"/><path class="oawml0uxs"/><path class="nhp0nusji"/><path class="r4mbiqbrr"/></g>`,
		"fallback": "fmicon:python-duotone",
	});
}

export default Component;
