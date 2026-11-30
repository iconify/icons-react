import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/a/as7u5acup.css';
import '../../css/t/t260qb9fp.css';
import '../../css/z/zmjjefbji.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="as7u5acup"/><path class="t260qb9fp"/><path class="zmjjefbji"/></g>`,
		"fallback": "kubai-line:octagon-pause",
	});
}

export default Component;
