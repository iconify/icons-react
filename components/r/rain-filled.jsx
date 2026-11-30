import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/d69lyebqq.css';
import '../../css/w/w435-fbdo.css';
import '../../css/e/eseqjhq0y.css';
import '../../css/t/te5v8d_wv.css';
import '../../css/a/a523h9bda.css';
import '../../css/a/axyqg5uel.css';
import '../../css/v/vux4gkbhn.css';
import '../../css/z/z475fobui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4ufTTMHS" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="d69lyebqq"/><path class="w435-fbdo"/></mask><mask id="SVGlEthgdsG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="eseqjhq0y"/></mask><g mask="url(#SVG4ufTTMHS)"><path class="te5v8d_wv"/></g><path class="a523h9bda"/><g mask="url(#SVGlEthgdsG)"><path class="axyqg5uel"/></g><g mask="url(#SVGlEthgdsG)"><path class="vux4gkbhn"/></g><path class="z475fobui"/></g>`,
		"fallback": "kineticons:rain-filled",
	});
}

export default Component;
