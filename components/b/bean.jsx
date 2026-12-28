import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mdlosob1p.css';
import '../../css/q/qnuw_5beu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="mdlosob1p"/><path class="qnuw_5beu"/></g>`,
		"fallback": "vadivam:bean",
	});
}

export default Component;
