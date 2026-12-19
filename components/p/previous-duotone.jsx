import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cx96xxbvv.css';
import '../../css/l/l853m6bxf.css';
import '../../css/v/vumd37jqw.css';
import '../../css/b/bmahu7bkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cx96xxbvv"/><path class="l853m6bxf"/></g><path class="vumd37jqw"/><path class="bmahu7bkv"/></g>`,
		"fallback": "fmicon:previous-duotone",
	});
}

export default Component;
