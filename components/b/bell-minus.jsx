import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fampvr_yo.css';
import '../../css/c/ce1wrrbuy.css';
import '../../css/r/rxnkmyb-c.css';
import '../../css/j/jprnakb2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="fampvr_yo"/><path class="ce1wrrbuy"/><path class="rxnkmyb-c"/><path class="jprnakb2y"/></g>`,
		"fallback": "matita:bell-minus",
	});
}

export default Component;
