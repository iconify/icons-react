import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r7jt_jeyn.css';
import '../../css/g/goz9xpbzp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="r7jt_jeyn"/><path class="goz9xpbzp"/></g>`,
		"fallback": "vadivam:turntable",
	});
}

export default Component;
