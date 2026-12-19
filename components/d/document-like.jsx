import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3n6zudtz.css';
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
		"content": `<g class="hntgybcog"><path class="l3n6zudtz"/><path class="ezsorxwvo"/><path class="rus8x7bib"/></g>`,
		"fallback": "fmicon:document-like",
	});
}

export default Component;
