import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/vyqayxcup.css';
import '../../css/t/tku_99jmw.css';
import '../../css/m/m9qo-ibak.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="vyqayxcup wm-shadow"/><path class="tku_99jmw wm-shadow"/><path class="m9qo-ibak"/></g>`,
		"fallback": "withicons-brutal:crutch",
	});
}

export default Component;
