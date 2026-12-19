import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h2jjbl4lv.css';
import '../../css/c/c4vw-q_cy.css';
import '../../css/h/htp186gwb.css';
import '../../css/j/j-mzfob-v.css';
import '../../css/x/xlred--di.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h2jjbl4lv"/><path class="c4vw-q_cy"/><path class="htp186gwb"/><path class="j-mzfob-v"/><path class="xlred--di"/></g>`,
		"fallback": "fmicon:microscope-broken",
	});
}

export default Component;
