import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/auqc0l2pb.css';
import '../../css/u/uzu-udbmv.css';
import '../../css/v/vj3k5ibor.css';
import '../../css/o/oamaorxqt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="auqc0l2pb"/><path class="uzu-udbmv"/><path class="vj3k5ibor"/><path class="oamaorxqt"/></g>`,
		"fallback": "kubai-line:whiteboard",
	});
}

export default Component;
