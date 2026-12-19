import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/h6awq0bic.css';
import '../../css/h/htkr_lbvu.css';
import '../../css/e/eb7zlqbai.css';
import '../../css/f/finqymbdi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="h6awq0bic"/><path class="htkr_lbvu"/><path class="eb7zlqbai"/><path class="finqymbdi"/></g>`,
		"fallback": "fmicon:blogger-twotone",
	});
}

export default Component;
