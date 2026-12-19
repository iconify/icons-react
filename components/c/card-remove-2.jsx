import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/n/njjdvjfth.css';
import '../../css/f/fcryw8b-k.css';
import '../../css/p/paa_c5b4i.css';
import '../../css/z/z9-oi4oel.css';
import '../../css/l/laqalru6i.css';
import '../../css/u/uz_wy8bys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="njjdvjfth"/><path class="fcryw8b-k"/><path class="paa_c5b4i"/><path class="z9-oi4oel"/><path class="laqalru6i"/><path class="uz_wy8bys"/></g>`,
		"fallback": "fmicon:card-remove-2",
	});
}

export default Component;
