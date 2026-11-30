import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hwf573-1v.css';
import '../../css/a/a27p0i-fr.css';
import '../../css/w/w_euwac7d.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/s/s5eb9p0ha.css';
import '../../css/n/n4lk63bsz.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWKTVTcsk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hwf573-1v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a27p0i-fr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w_euwac7d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h2-2dgnfu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s5eb9p0ha"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n4lk63bsz"/></g></mask><rect mask="url(#SVGWKTVTcsk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:git-graph-filled",
	});
}

export default Component;
