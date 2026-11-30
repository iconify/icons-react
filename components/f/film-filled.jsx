import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/qnztuxeru.css';
import '../../css/t/tfg_ypbgy.css';
import '../../css/z/zy_3w9b0a.css';
import '../../css/g/gq144cc1i.css';
import '../../css/a/aignw2bzc.css';
import '../../css/a/afi1rxpsa.css';
import '../../css/k/kr_oygw-w.css';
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
		"content": `<g class="dt0cm9dhy"><mask id="SVGTjkqNdFN" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qnztuxeru"/><path class="tfg_ypbgy"/><path class="zy_3w9b0a"/><path class="gq144cc1i"/><path class="aignw2bzc"/><path class="afi1rxpsa"/><path class="kr_oygw-w"/></mask><g mask="url(#SVGTjkqNdFN)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`,
		"fallback": "kineticons:film-filled",
	});
}

export default Component;
