import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yp7pb39fv.css';
import '../../css/r/rmko0mbvw.css';
import '../../css/g/gif95qbyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yp7pb39fv"/><path class="rmko0mbvw"/></g><path class="gif95qbyq"/></g>`,
		"fallback": "fmicon:direct-right-duotone",
	});
}

export default Component;
