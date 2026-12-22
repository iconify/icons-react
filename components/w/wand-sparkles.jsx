import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mwoinrbtb.css';
import '../../css/j/jhvn7ccej.css';
import '../../css/m/m534yupso.css';
import '../../css/w/w-zh41b9b.css';
import '../../css/d/dg_kucbqs.css';
import '../../css/n/nj4msxb_g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mwoinrbtb"/><path class="jhvn7ccej"/><path class="m534yupso"/><path class="w-zh41b9b"/><path class="dg_kucbqs"/><path class="nj4msxb_g"/></g>`,
		"fallback": "matita:wand-sparkles",
	});
}

export default Component;
