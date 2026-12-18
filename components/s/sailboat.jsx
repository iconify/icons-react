import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebfhc3bac.css';
import '../../css/i/ivt9b5bvj.css';
import '../../css/o/op77jdbdg.css';
import '../../css/g/gqv3wr-xg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ebfhc3bac"/><path class="ivt9b5bvj"/><path class="op77jdbdg"/><path class="gqv3wr-xg"/></g>`,
		"fallback": "kubai-line:sailboat",
	});
}

export default Component;
