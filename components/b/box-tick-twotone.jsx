import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nht6wyn9k.css';
import '../../css/x/x94x5vp1w.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/s30ep7boz.css';
import '../../css/a/adm5quhcn.css';
import '../../css/m/mvuku6hby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nht6wyn9k"/><path class="x94x5vp1w"/><g class="n52mgrb1s"><path class="s30ep7boz"/><path class="adm5quhcn"/><path class="mvuku6hby"/></g></g>`,
		"fallback": "fmicon:box-tick-twotone",
	});
}

export default Component;
