import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gw2ikz6fh.css';
import '../../css/n/n29orka1s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gw2ikz6fh"/><path class="n29orka1s"/></g>`,
		"fallback": "vadivam:baby",
	});
}

export default Component;
