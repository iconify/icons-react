import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-cx7dbpv.css';
import '../../css/d/dwuf0pi1s.css';
import '../../css/w/woxmvabdx.css';
import '../../css/l/l0fccrb4w.css';
import '../../css/r/rf2iq2_-s.css';
import '../../css/j/jwx573bvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="k-cx7dbpv"/><path class="dwuf0pi1s"/><line x1="12" x2="12" y1="15" y2="8.5"/><path class="woxmvabdx"/><circle class="l0fccrb4w"/><circle class="rf2iq2_-s"/><circle class="jwx573bvb"/></g>`,
		"fallback": "nodo:fiber-optic",
	});
}

export default Component;
