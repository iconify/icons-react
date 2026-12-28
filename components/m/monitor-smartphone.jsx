import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tcni7vbvg.css';
import '../../css/r/rp9dgac2p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="tcni7vbvg"/><path class="rp9dgac2p"/></g>`,
		"fallback": "vadivam:monitor-smartphone",
	});
}

export default Component;
