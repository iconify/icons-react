import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/q750wu1kg.css';
import '../../css/m/ml1e0_bny.css';
import '../../css/o/oi7bpfbgn.css';
import '../../css/b/bcq2mt3-h.css';
import '../../css/e/e7fjltb5i.css';
import '../../css/a/a523h9bda.css';
import '../../css/s/shsqszbcc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNY31gdJB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="q750wu1kg"/><path class="ml1e0_bny"/></mask><mask id="SVGSvIAKdPm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oi7bpfbgn"/></mask><g mask="url(#SVGNY31gdJB)"><path class="bcq2mt3-h"/></g><g mask="url(#SVGSvIAKdPm)"><path class="e7fjltb5i"/></g><path class="a523h9bda"/><g mask="url(#SVGSvIAKdPm)"><path class="shsqszbcc"/></g></g>`,
		"fallback": "kineticons:cloud-upload-filled",
	});
}

export default Component;
