import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/g/gi_l0xbgg.css';
import '../../css/c/clvdnoaat.css';
import '../../css/q/q13af7t1j.css';
import '../../css/q/qv3vwsbpw.css';
import '../../css/k/kyb-oew-b.css';
import '../../css/u/updi-jn1e.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGwDpj06zd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="gi_l0xbgg"/><path class="clvdnoaat"/><path class="q13af7t1j"/><path class="qv3vwsbpw"/><path class="kyb-oew-b"/><path class="updi-jn1e"/></mask><g mask="url(#SVGwDpj06zd)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:dice-six-filled",
	});
}

export default Component;
