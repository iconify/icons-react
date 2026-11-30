import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yzqk69bgt.css';
import '../../css/u/uybrwbbbs.css';
import '../../css/q/q8r5enbuu.css';
import '../../css/d/dcyka06tt.css';
import '../../css/l/lbdidybwf.css';
import '../../css/a/aha413bwg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG19hRrcrB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yzqk69bgt"/><path class="uybrwbbbs"/><path class="q8r5enbuu"/></mask><g mask="url(#SVG19hRrcrB)"><path class="dcyka06tt"/><path class="lbdidybwf"/></g><path class="aha413bwg"/></g>`,
		"fallback": "kineticons:backpack-filled",
	});
}

export default Component;
