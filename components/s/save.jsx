import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c_wjrmb7j.css';
import '../../css/d/dxsvod0hy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="c_wjrmb7j"/><path class="dxsvod0hy"/></g>`,
		"fallback": "vadivam:save",
	});
}

export default Component;
