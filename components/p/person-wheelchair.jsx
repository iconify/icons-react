import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ehotb51vf.css';
import '../../css/d/d79oyzb2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ehotb51vf"/><circle class="d79oyzb2x"/></g>`,
		"fallback": "lucide:person-wheelchair",
	});
}

export default Component;
