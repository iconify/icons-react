import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/g/g3ftsqq1u.css';
import '../../css/y/ynr1dumxv.css';
import '../../css/u/une7tebir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="g3ftsqq1u"/><path class="ynr1dumxv"/><path class="une7tebir"/></g>`,
		"fallback": "kubai-line:scaling",
	});
}

export default Component;
