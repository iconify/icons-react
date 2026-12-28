import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xoxfupb2f.css';
import '../../css/a/a0b-adwmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xoxfupb2f"/><path class="a0b-adwmb"/></g>`,
		"fallback": "vadivam:car",
	});
}

export default Component;
