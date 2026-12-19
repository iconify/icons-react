import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fgmj0ub3e.css';
import '../../css/s/sy5vvlbuu.css';
import '../../css/q/qkrtrqibz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fgmj0ub3e"/><path class="sy5vvlbuu"/><path class="qkrtrqibz"/></g>`,
		"fallback": "fmicon:lamp-charge-broken",
	});
}

export default Component;
