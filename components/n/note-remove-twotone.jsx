import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oosj1nvpy.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/v/v85oihb4h.css';
import '../../css/n/n3qc19bia.css';
import '../../css/u/ug0jeibno.css';
import '../../css/c/cr7a6ubfb.css';
import '../../css/t/trb41ybsn.css';
import '../../css/t/tx4j8cbuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oosj1nvpy"/><g class="fj-6xh4wb"><path class="v85oihb4h"/><path class="n3qc19bia"/></g><path class="ug0jeibno"/><path class="cr7a6ubfb"/><path class="trb41ybsn"/><path class="tx4j8cbuu"/></g>`,
		"fallback": "fmicon:note-remove-twotone",
	});
}

export default Component;
