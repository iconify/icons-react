import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/ra7y17erk.css';
import '../../css/i/io7crcb_y.css';
import '../../css/b/bhm3qrbub.css';
import '../../css/j/jvurcyxrq.css';
import '../../css/z/zozhfwluy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="ra7y17erk"/><path class="io7crcb_y"/><path class="bhm3qrbub"/><path class="jvurcyxrq"/><path class="zozhfwluy"/></g>`,
		"fallback": "fmicon:briefcase",
	});
}

export default Component;
