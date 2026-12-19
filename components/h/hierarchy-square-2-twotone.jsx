import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qk0n2-b7l.css';
import '../../css/k/kjzzrobzu.css';
import '../../css/z/z48u92bbh.css';
import '../../css/e/esapmqmms.css';
import '../../css/m/m7xof2bio.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="qk0n2-b7l"/><path class="kjzzrobzu"/><path class="z48u92bbh"/><path class="esapmqmms"/><path class="m7xof2bio"/></g><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:hierarchy-square-2-twotone",
	});
}

export default Component;
