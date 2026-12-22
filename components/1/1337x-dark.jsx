import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/ol52uq4qf.css';
import '../../css/q/qtfcxlbrn.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ol52uq4qf"/><path class="qtfcxlbrn"/>`,
		"fallback": "selfhst:1337x-dark",
	});
}

export default Component;
