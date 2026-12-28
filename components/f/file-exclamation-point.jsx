import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g8hb2dbwz.css';
import '../../css/u/uj811gift.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g8hb2dbwz"/><path class="uj811gift"/></g>`,
		"fallback": "vadivam:file-exclamation-point",
	});
}

export default Component;
