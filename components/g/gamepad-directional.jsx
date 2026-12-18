import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yyi_7f95v.css';
import '../../css/q/qcqtpob0j.css';
import '../../css/j/juax4wbvu.css';
import '../../css/z/zsx2_nbvp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yyi_7f95v"/><path class="qcqtpob0j"/><path class="juax4wbvu"/><path class="zsx2_nbvp"/></g>`,
		"fallback": "kubai-line:gamepad-directional",
	});
}

export default Component;
