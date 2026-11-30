import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ymsgqcbta.css';
import '../../css/i/i9f-ksbvt.css';
import '../../css/z/zmuljubko.css';
import '../../css/q/q-frw9b4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ymsgqcbta"/><path class="i9f-ksbvt"/><path class="zmuljubko"/><path class="q-frw9b4o"/></g>`,
		"fallback": "kineticons:sticky-note-check-duotone",
	});
}

export default Component;
