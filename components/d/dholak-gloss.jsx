import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/a/aj6-tbrgg.css';
import '../../css/m/m2cty47ys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="aj6-tbrgg wm-k"/><path class="m2cty47ys wm-a"/></g>`,
		"fallback": "withicons:dholak-gloss",
	});
}

export default Component;
