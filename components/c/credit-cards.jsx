import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/abukhrwmu.css';
import '../../css/x/xjwld138s.css';
import '../../css/u/u1x0p_boh.css';
import '../../css/p/pk9kgvgbs.css';
import '../../css/m/m5fgllh_f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="abukhrwmu"/><path class="xjwld138s"/><path class="u1x0p_boh"/><path class="pk9kgvgbs"/><path class="m5fgllh_f"/></g>`,
		"fallback": "biskit:credit-cards",
	});
}

export default Component;
