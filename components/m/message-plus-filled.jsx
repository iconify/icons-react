import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/a/a3m2pkb3o.css';
import '../../css/o/orijt-b6y.css';
import '../../css/j/jcbc7rpks.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlwYx3bqZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="myh6kbc8e"/><path class="a3m2pkb3o"/></mask><g mask="url(#SVGlwYx3bqZ)"><path class="orijt-b6y"/><path class="jcbc7rpks"/></g></g>`,
		"fallback": "kineticons:message-plus-filled",
	});
}

export default Component;
