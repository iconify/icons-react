import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qou4x3byp.css';
import '../../css/l/lo90_4baf.css';
import '../../css/a/awu_edbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="qou4x3byp"/><path class="lo90_4baf"/><path class="awu_edbah"/></g>`,
		"fallback": "vadivam:mail-pen",
	});
}

export default Component;
