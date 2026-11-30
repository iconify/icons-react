import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/d-9u4gbii.css';
import '../../css/g/g37-bwacl.css';
import '../../css/v/vslz5yb3q.css';
import '../../css/b/b9pkdpbwk.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/u/uom619j2j.css';
import '../../css/c/crq_ckc6d.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGISxFecwE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d-9u4gbii"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g37-bwacl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vslz5yb3q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b9pkdpbwk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lyh8c17jd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uom619j2j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="crq_ckc6d"/></g></mask><rect mask="url(#SVGISxFecwE)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:waypoints-filled",
	});
}

export default Component;
