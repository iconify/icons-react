import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/n/naalzxt1x.css';
import '../../css/l/l3iihjbwy.css';
import '../../css/k/kv2fms3jt.css';
import '../../css/o/oepco3b5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="naalzxt1x"/><path class="l3iihjbwy"/><path class="kv2fms3jt"/><path class="oepco3b5h"/></g></g>`,
		"fallback": "fmicon:scissor-video-audio-image-twotone",
	});
}

export default Component;
