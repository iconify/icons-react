import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oyd-rectg.css';
import '../../css/d/d4md28ubz.css';
import '../../css/r/ry7qj1bpw.css';
import '../../css/o/ow0diuu1x.css';
import '../../css/z/z4-pbzbfm.css';
import '../../css/c/ceyplb27a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="oyd-rectg"/><path class="d4md28ubz"/><path class="ry7qj1bpw"/><path class="ow0diuu1x"/><path class="z4-pbzbfm"/><path class="ceyplb27a"/></g>`,
		"fallback": "biskit:eye-closed",
	});
}

export default Component;
