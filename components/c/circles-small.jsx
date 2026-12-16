import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/ahp51pi2v.css';
import '../../css/n/nkyqvxb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ahp51pi2v"/><circle class="nkyqvxb3g"/></g>`,
		"fallback": "lucide:circles-small",
	});
}

export default Component;
