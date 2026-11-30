import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tf-8tkxxf.css';
import '../../css/c/c1aadcc6n.css';
import '../../css/x/xq1z9ibrt.css';
import '../../css/b/boi-2rb3m.css';
import '../../css/r/rsfss2g9k.css';
import '../../css/t/tj7sasbdf.css';
import '../../css/a/a68a2tbhp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tf-8tkxxf"/><path class="c1aadcc6n"/><path class="xq1z9ibrt"/><path class="boi-2rb3m"/><path class="rsfss2g9k"/><path class="tj7sasbdf"/><path class="a68a2tbhp"/></g>`,
		"fallback": "kineticons:roller-coaster",
	});
}

export default Component;
