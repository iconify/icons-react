import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qdc2m4vbr.css';
import '../../css/d/dvsefwbgy.css';
import '../../css/o/o5fuc24pj.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/u/u2lqqn7tv.css';
import '../../css/l/levsxzrys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qdc2m4vbr"/><path class="dvsefwbgy"/><path class="o5fuc24pj"/><path class="bg2ejdbaq"/><path class="u2lqqn7tv"/><path class="levsxzrys"/></g>`,
		"fallback": "kineticons:book-open-check-duotone",
	});
}

export default Component;
