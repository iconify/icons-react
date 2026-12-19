import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/p/pi381j8ji.css';
import '../../css/j/jmurw0bvs.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="pi381j8ji"/></g><path class="jmurw0bvs"/><path class="v2nmbtdke"/></g>`,
		"fallback": "fmicon:facebook-duotone",
	});
}

export default Component;
