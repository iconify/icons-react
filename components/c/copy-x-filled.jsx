import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u2gl5w32d.css';
import '../../css/a/a4gb9-brd.css';
import '../../css/p/po3v5bb-i.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/q/qagc1qa8v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzJUlO1kf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u2gl5w32d"/><path class="a4gb9-brd"/></mask><g mask="url(#SVGzJUlO1kf)"><path class="po3v5bb-i"/><path class="pn1hbltyw"/></g><path class="qagc1qa8v"/></g>`,
		"fallback": "kineticons:copy-x-filled",
	});
}

export default Component;
