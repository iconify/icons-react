import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y63dd6b4p.css';
import '../../css/l/lgsu7559a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="y63dd6b4p"/><path class="lgsu7559a"/></g>`,
		"fallback": "vadivam:mail-minus",
	});
}

export default Component;
