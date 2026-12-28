import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l6_cgyfhd.css';
import '../../css/y/yboj8jrsq.css';
import '../../css/a/a1tk7_bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l6_cgyfhd"/><path class="yboj8jrsq"/><path class="a1tk7_bif"/></g>`,
		"fallback": "vadivam:mail-badge",
	});
}

export default Component;
