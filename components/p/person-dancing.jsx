import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/mw9rpgbpv.css';
import '../../css/b/bgf0p5bok.css';
import '../../css/g/g32ieslwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="mw9rpgbpv wm-shadow"/><path class="bgf0p5bok wm-shadow"/><path class="g32ieslwg"/></g>`,
		"fallback": "withicons-brutal:person-dancing",
	});
}

export default Component;
