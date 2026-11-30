import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fka117bcb.css';
import '../../css/j/jq04q4dsw.css';
import '../../css/a/au8vmqfwt.css';
import '../../css/l/lgpwkabnb.css';
import '../../css/c/c9_wa-bzd.css';
import '../../css/c/cbhkvd6hc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fka117bcb"/><path class="jq04q4dsw"/><path class="au8vmqfwt"/><path class="lgpwkabnb"/><path class="c9_wa-bzd"/><path class="cbhkvd6hc"/><path class="fka117bcb"/></g>`,
		"fallback": "kineticons:fire-extinguisher-duotone",
	});
}

export default Component;
