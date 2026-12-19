import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rd1clmbxe.css';
import '../../css/c/csi8fnbgy.css';
import '../../css/e/ey-iqibqg.css';
import '../../css/a/apixygbco.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rd1clmbxe"/><path class="csi8fnbgy"/><path class="ey-iqibqg"/><path class="apixygbco"/></g>`,
		"fallback": "fmicon:dribbble",
	});
}

export default Component;
