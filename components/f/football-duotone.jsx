import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mkt207btj.css';
import '../../css/b/bf3pi2c7e.css';
import '../../css/j/jrp2xebmc.css';
import '../../css/g/gx35_lbkf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mkt207btj"/><path class="bf3pi2c7e"/><path class="jrp2xebmc"/><path class="gx35_lbkf"/></g>`,
		"fallback": "lucide-extended:football-duotone",
	});
}

export default Component;
