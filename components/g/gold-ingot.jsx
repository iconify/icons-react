import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/h/hrzn835-g.css';
import '../../css/b/bl7bv0bcb.css';
import '../../css/d/dc_1q0bll.css';
import '../../css/o/o-0pl4bor.css';
import '../../css/p/peic2sgwx.css';
import '../../css/j/jv-z7sbvy.css';
import '../../css/a/a_pmnqboz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="hrzn835-g wm-shadow"/><path class="bl7bv0bcb wm-shadow"/><path class="dc_1q0bll"/><path class="o-0pl4bor"/><path class="peic2sgwx"/><path class="jv-z7sbvy"/><path class="a_pmnqboz"/></g>`,
		"fallback": "withicons-brutal:gold-ingot",
	});
}

export default Component;
