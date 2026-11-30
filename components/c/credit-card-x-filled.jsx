import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gczym9egt.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/g/gq6fnjbuw.css';
import '../../css/i/i6tgaob8g.css';
import '../../css/l/ltw0lve4p.css';
import '../../css/s/ssxxvubxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqXn9udIl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gczym9egt"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGqXn9udIl)"><path class="gq6fnjbuw"/></g><path class="i6tgaob8g"/><path class="ltw0lve4p"/><path class="ssxxvubxy"/></g>`,
		"fallback": "kineticons:credit-card-x-filled",
	});
}

export default Component;
