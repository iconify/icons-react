import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dzzrrnbqk.css';
import '../../css/g/grp9m_10s.css';
import '../../css/n/n_kk_m3ag.css';
import '../../css/w/w0ecuwsls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="dzzrrnbqk"/><rect class="grp9m_10s"/><rect class="n_kk_m3ag"/><path class="w0ecuwsls"/><line x1="7" x2="17" y1="19" y2="19"/></g>`,
		"fallback": "nodo:vector",
	});
}

export default Component;
