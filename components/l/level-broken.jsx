import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw1dnsbaa.css';
import '../../css/c/cz71o7b5m.css';
import '../../css/w/wa_tvrb_t.css';
import '../../css/t/tnw7h1bra.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cw1dnsbaa"/><path class="cz71o7b5m"/><path class="wa_tvrb_t"/><path class="tnw7h1bra"/></g>`,
		"fallback": "fmicon:level-broken",
	});
}

export default Component;
