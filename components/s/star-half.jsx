import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n_onurb-c.css';
import '../../css/v/vh5jy7bgm.css';
import '../../css/j/jrv3r4b4k.css';
import '../../css/u/u2va9fv5d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="n_onurb-c wm-shadow"/><path class="vh5jy7bgm wm-shadow"/><path class="jrv3r4b4k"/><path class="u2va9fv5d"/></g>`,
		"fallback": "withicons-brutal:star-half",
	});
}

export default Component;
