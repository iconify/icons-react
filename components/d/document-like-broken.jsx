import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hwnyug1tx.css';
import '../../css/e/ezsorxwvo.css';
import '../../css/r/rus8x7bib.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hwnyug1tx"/><path class="ezsorxwvo"/><path class="rus8x7bib"/></g>`,
		"fallback": "fmicon:document-like-broken",
	});
}

export default Component;
