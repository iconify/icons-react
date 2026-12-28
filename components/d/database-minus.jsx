import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/hakaj2bww.css';
import '../../css/l/lj5ctvb_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="hakaj2bww"/><path class="lj5ctvb_r"/></g>`,
		"fallback": "vadivam:database-minus",
	});
}

export default Component;
