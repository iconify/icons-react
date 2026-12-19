import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrszapybp.css';
import '../../css/f/f82ncbwbd.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/i/i_p-tdbnq.css';
import '../../css/u/u96u05xtn.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrszapybp"/><path class="f82ncbwbd"/><path class="oh3bfxbot"/><path class="i_p-tdbnq"/><path class="u96u05xtn"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:arrange-circle-2-broken",
	});
}

export default Component;
