import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wh1kkob1l.css';
import '../../css/o/o7mwsacit.css';
import '../../css/m/m7b3m4blq.css';
import '../../css/t/tpe61zbnm.css';
import '../../css/i/i7jq6qbvv.css';
import '../../css/r/rjpdoebfp.css';
import '../../css/d/d5ssx3b-o.css';
import '../../css/r/rq5p42bet.css';
import '../../css/s/skrpfjb3o.css';
import '../../css/e/er7imoppt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGgTjCRb6x" x1="0" x2="0" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="wh1kkob1l"/><stop offset=".45" class="wh1kkob1l"/><stop offset="1" class="o7mwsacit"/></linearGradient><linearGradient id="SVG3qbaJdAx" x1="1.5" x2="22" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="m7b3m4blq"/><stop offset=".28" class="tpe61zbnm"/><stop offset=".5" class="m7b3m4blq"/><stop offset=".78" class="i7jq6qbvv"/><stop offset="1" class="m7b3m4blq"/></linearGradient></defs><path fill="url(#SVGgTjCRb6x)" stroke="url(#SVG3qbaJdAx)" class="rjpdoebfp wm-k"/><path class="d5ssx3b-o wm-shine"/><path class="rq5p42bet wm-shine"/><path class="skrpfjb3o wm-shine"/><path class="er7imoppt wm-shine"/></g>`,
		"fallback": "withicons-lunar:arrow-big-left",
	});
}

export default Component;
