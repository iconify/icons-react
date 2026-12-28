import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rx1p6cq0o.css';
import '../../css/h/hcuor1b2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rx1p6cq0o"/><path class="hcuor1b2o"/></g>`,
		"fallback": "vadivam:file-cog",
	});
}

export default Component;
