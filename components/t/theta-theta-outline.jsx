import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/anjz4wblu.css';
import '../../css/c/ckjngkb9y.css';
import '../../css/h/h1s_gcp7j.css';
import '../../css/p/pdfwv1kwf.css';
import '../../css/j/jcdf00wpk.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="anjz4wblu"/><path class="ckjngkb9y"/><path class="h1s_gcp7j"/><path class="pdfwv1kwf"/><path class="jcdf00wpk"/><path class="ew6244cld"/></g>`,
		"fallback": "fmicon:theta-theta-outline",
	});
}

export default Component;
