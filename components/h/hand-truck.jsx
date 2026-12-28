import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rxc0-5b9p.css';
import '../../css/m/m3ru_yqoy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="rxc0-5b9p"/><path class="m3ru_yqoy"/></g>`,
		"fallback": "vadivam:hand-truck",
	});
}

export default Component;
