import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jpphfbbqa.css';
import '../../css/t/tnwnmo5_r.css';
import '../../css/j/j7m-5mbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="jpphfbbqa"/><path class="tnwnmo5_r"/><path class="j7m-5mbby"/></g>`,
		"fallback": "kubai-line:form",
	});
}

export default Component;
