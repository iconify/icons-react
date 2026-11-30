import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/x4y7dp8ml.css';
import '../../css/a/av16cjb1e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG44tQnpKi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x4y7dp8ml"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="av16cjb1e"/></g></mask><rect mask="url(#SVG44tQnpKi)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zodiac-leo-filled",
	});
}

export default Component;
