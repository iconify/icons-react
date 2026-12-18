import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/ksdo6_bvg.css';
import '../../css/o/o6mrfzcjb.css';
import '../../css/t/twsvgdh_s.css';
import '../../css/y/ywgrdj62v.css';
import '../../css/d/dtkjctbtf.css';
import '../../css/w/w2f697b8r.css';
import '../../css/x/x5xjcixar.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ksdo6_bvg"/><circle class="o6mrfzcjb"/><circle class="twsvgdh_s"/><circle class="ywgrdj62v"/><line x1="7" x2="17" y1="10.25" y2="10.25"/><rect class="dtkjctbtf"/><path class="w2f697b8r"/><circle class="x5xjcixar"/></g>`,
		"fallback": "nodo:tape-recorder",
	});
}

export default Component;
