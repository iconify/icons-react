import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xu_hsdf8l.css';
import '../../css/o/oz4-nvb_h.css';
import '../../css/e/e31u1ebin.css';
import '../../css/l/laueg5_bc.css';
import '../../css/w/w8cwwacdn.css';
import '../../css/m/m4giy5bta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xu_hsdf8l"/><path class="oz4-nvb_h"/><path class="e31u1ebin"/><path class="laueg5_bc"/><path class="w8cwwacdn"/><path class="m4giy5bta"/></g>`,
		"fallback": "fmicon:hierarchy-square-3",
	});
}

export default Component;
