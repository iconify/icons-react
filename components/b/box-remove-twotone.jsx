import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/m/mvuku6hby.css';
import '../../css/m/mucxp1p-y.css';
import '../../css/q/q_9-dqbig.css';
import '../../css/l/ldvyyqy_j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="mvuku6hby"/></g><path class="mucxp1p-y"/><path class="q_9-dqbig"/><path class="ldvyyqy_j"/></g>`,
		"fallback": "fmicon:box-remove-twotone",
	});
}

export default Component;
