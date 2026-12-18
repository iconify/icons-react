import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/d/dxi--fbcj.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/p/p9jxasbpw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="nh234736g"/><path class="dxi--fbcj"/><circle class="iq7c02bsp"/><line x1="15.94" x2="13.5" y1="16.88" y2="12"/><circle class="p9jxasbpw"/></g>`,
		"fallback": "nodo:hard-drive",
	});
}

export default Component;
