import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mt7toubku.css';
import '../../css/i/iw-35jbot.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/r/rnc0wgbpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mt7toubku"/><path class="iw-35jbot"/></g><path class="g7faa2bnd"/><path class="rnc0wgbpi"/></g>`,
		"fallback": "fmicon:receipt-square-duotone",
	});
}

export default Component;
