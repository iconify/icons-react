import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gczym9egt.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/q/qvrecdcqy.css';
import '../../css/y/yfp938qeq.css';
import '../../css/a/a6qpeflvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqXn9udIl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gczym9egt"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGqXn9udIl)"><path class="qvrecdcqy"/></g><path class="yfp938qeq"/><path class="a6qpeflvy"/></g>`,
		"fallback": "kineticons:payment-done-filled",
	});
}

export default Component;
