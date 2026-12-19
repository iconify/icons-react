import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/x/x4al5tbox.css';
import '../../css/r/rgldz1bkv.css';
import '../../css/f/fsjw6h9am.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ey-iqibqg"/><g class="x4al5tbox"><path class="rgldz1bkv"/><path class="fsjw6h9am"/></g></g>`,
		"fallback": "fmicon:arrow-right-3-twotone",
	});
}

export default Component;
