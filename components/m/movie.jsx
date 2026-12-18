import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/q/qh_7ntewq.css';
import '../../css/q/qs2t10bps.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="qh_7ntewq"/><path class="qs2t10bps"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:movie",
	});
}

export default Component;
