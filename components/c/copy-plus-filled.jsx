import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dftf71u4r.css';
import '../../css/n/nmwyno9ei.css';
import '../../css/p/po3v5bb-i.css';
import '../../css/p/pn1hbltyw.css';
import '../../css/z/zlf7r1kic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4L62Bb0H" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dftf71u4r"/><path class="nmwyno9ei"/></mask><g mask="url(#SVG4L62Bb0H)"><path class="po3v5bb-i"/><path class="pn1hbltyw"/></g><path class="zlf7r1kic"/></g>`,
		"fallback": "kineticons:copy-plus-filled",
	});
}

export default Component;
