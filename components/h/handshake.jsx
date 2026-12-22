import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mazo8rbqj.css';
import '../../css/p/pvjyn136m.css';
import '../../css/h/hb-bi8b2z.css';
import '../../css/q/qbd-ab14i.css';
import '../../css/o/ob5-5f2es.css';
import '../../css/m/mmv-hcb3d.css';
import '../../css/u/ugsehmb4r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mazo8rbqj"/><path class="pvjyn136m"/><path class="hb-bi8b2z"/><path class="qbd-ab14i"/><path class="ob5-5f2es"/><path class="mmv-hcb3d"/><path class="ugsehmb4r"/></g>`,
		"fallback": "matita:handshake",
	});
}

export default Component;
