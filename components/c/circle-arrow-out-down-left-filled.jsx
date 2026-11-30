import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/f/fr3sfqb6d.css';
import '../../css/i/izu413bpj.css';
import '../../css/d/dydezibew.css';
import '../../css/a/a3hbecbxx.css';
import '../../css/d/d_sts8kwb.css';
import '../../css/t/tzkuq4bgt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGzsCVddVM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="fr3sfqb6d"/></mask><mask id="SVGvWKuid6y" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="izu413bpj"/></mask><g mask="url(#SVGzsCVddVM)"><path class="dydezibew"/></g><path class="a3hbecbxx"/><g mask="url(#SVGvWKuid6y)"><path class="d_sts8kwb"/></g><path class="tzkuq4bgt"/></g>`,
		"fallback": "kineticons:circle-arrow-out-down-left-filled",
	});
}

export default Component;
