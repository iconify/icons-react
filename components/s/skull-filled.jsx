import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i2pibnxur.css';
import '../../css/j/j7y8z7b7h.css';
import '../../css/z/z3gzwhb7b.css';
import '../../css/p/pbrzwnbch.css';
import '../../css/h/h8_-rsnep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGD3zQEcXs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i2pibnxur"/><path class="j7y8z7b7h"/><path class="z3gzwhb7b"/></mask><g mask="url(#SVGD3zQEcXs)"><path class="pbrzwnbch"/><path class="h8_-rsnep"/></g></g>`,
		"fallback": "kineticons:skull-filled",
	});
}

export default Component;
