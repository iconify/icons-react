import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nl329xbnb.css';
import '../../css/w/wpm7etbjt.css';
import '../../css/y/y2tq6lxdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="nl329xbnb"/><path class="wpm7etbjt"/><path class="y2tq6lxdo"/></g>`,
		"fallback": "kubai-line:briefcase",
	});
}

export default Component;
