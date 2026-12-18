import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqsl1dt8p.css';
import '../../css/v/vbclo2b2a.css';
import '../../css/n/nevnwm4_g.css';
import '../../css/s/s4je3_bof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gqsl1dt8p"/><path class="vbclo2b2a"/><path class="nevnwm4_g"/><path class="s4je3_bof"/></g>`,
		"fallback": "biskit:wallet-check",
	});
}

export default Component;
