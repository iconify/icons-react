import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w-ntgnbvq.css';
import '../../css/n/nuz6-76is.css';
import '../../css/r/rkhcgsbdl.css';
import '../../css/w/wmpdqwbus.css';
import '../../css/w/wy0o7wb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w-ntgnbvq"/><path class="nuz6-76is"/><path class="rkhcgsbdl"/><path class="wmpdqwbus"/><path class="wy0o7wb_a"/></g>`,
		"fallback": "kineticons:letter-text",
	});
}

export default Component;
