import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/m/mvuku6hby.css';
import '../../css/m/mi_xf8bmo.css';
import '../../css/c/clup_ybuv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="mvuku6hby"/></g><path class="mi_xf8bmo"/><path class="clup_ybuv"/></g>`,
		"fallback": "fmicon:box-time-twotone",
	});
}

export default Component;
