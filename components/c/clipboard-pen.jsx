import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yn7i-qbnd.css';
import '../../css/r/rkrffcc5i.css';
import '../../css/a/awu_edbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="yn7i-qbnd"/><path class="rkrffcc5i"/><path class="awu_edbah"/></g>`,
		"fallback": "vadivam:clipboard-pen",
	});
}

export default Component;
