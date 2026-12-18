import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vd4cu32sh.css';
import '../../css/m/mbf_x7brg.css';
import '../../css/b/bp5kv71lb.css';
import '../../css/f/fr3pfsb1e.css';
import '../../css/t/t5m_yob1r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vd4cu32sh"/><path class="mbf_x7brg"/><path class="bp5kv71lb"/><path class="fr3pfsb1e"/><path class="t5m_yob1r"/></g>`,
		"fallback": "biskit:global",
	});
}

export default Component;
