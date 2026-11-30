import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/c9d511bhy.css';
import '../../css/y/y1m-8dy7u.css';
import '../../css/r/rxp3dn14x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhgsJOe7t" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c9d511bhy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y1m-8dy7u"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rxp3dn14x"/></g></mask><rect mask="url(#SVGhgsJOe7t)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:upload-tray-filled",
	});
}

export default Component;
