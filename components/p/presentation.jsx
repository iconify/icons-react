import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/gjvskrs9t.css';
import '../../css/b/bx0lr3fyl.css';
import '../../css/m/mjr73jebj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="gjvskrs9t"/><path class="bx0lr3fyl"/><path class="mjr73jebj"/></g>`,
		"fallback": "kubai-line:presentation",
	});
}

export default Component;
