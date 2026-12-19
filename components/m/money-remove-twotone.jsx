import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wa-hoobin.css';
import '../../css/q/qshi8wbvv.css';
import '../../css/c/c7ass9but.css';
import '../../css/i/imko651pz.css';
import '../../css/w/wpvpqj1bq.css';
import '../../css/d/dx7tp0k8a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="wa-hoobin"/><path class="qshi8wbvv"/><path class="c7ass9but"/><path class="imko651pz"/><path class="wpvpqj1bq"/><path class="dx7tp0k8a"/></g>`,
		"fallback": "fmicon:money-remove-twotone",
	});
}

export default Component;
