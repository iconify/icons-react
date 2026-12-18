import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pl9xlcbrl.css';
import '../../css/z/zq1yx3bdk.css';
import '../../css/w/wf55ovbyo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="pl9xlcbrl"/><path class="zq1yx3bdk"/><path class="wf55ovbyo"/></g>`,
		"fallback": "kubai-line:chart-funnel",
	});
}

export default Component;
