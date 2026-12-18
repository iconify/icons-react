import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/suynvrxcj.css';
import '../../css/h/hexl3_b_y.css';
import '../../css/y/ya5e_5bku.css';
import '../../css/x/x8ayckbyd.css';
import '../../css/h/hyol6qb8k.css';
import '../../css/p/prp3rsqwh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="suynvrxcj"/><path class="hexl3_b_y"/><line x1="12" x2="12" y1="7" y2="11"/><path class="ya5e_5bku"/><path class="x8ayckbyd"/><line x1="7.5" x2="7.5" y1="16.5" y2="20.5"/><path class="hyol6qb8k"/><path class="prp3rsqwh"/><line x1="16.5" x2="16.5" y1="16.5" y2="20.5"/></g>`,
		"fallback": "nodo:registry",
	});
}

export default Component;
