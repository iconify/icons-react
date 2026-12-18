import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uz8na6b4z.css';
import '../../css/s/slk4sp16n.css';
import '../../css/d/dicainbtc.css';
import '../../css/y/y-w2xccvc.css';
import '../../css/u/u-_5ng7kl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uz8na6b4z"/><path class="slk4sp16n"/><path class="dicainbtc"/><path class="y-w2xccvc"/><path class="u-_5ng7kl"/></g>`,
		"fallback": "biskit:car-battery",
	});
}

export default Component;
