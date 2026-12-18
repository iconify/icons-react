import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rfie_2ocv.css';
import '../../css/s/sumc_lb5n.css';
import '../../css/a/a4kiavben.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rfie_2ocv"/><path class="sumc_lb5n"/><line x1="6.5" x2="11" y1="11.5" y2="11.5"/><path class="a4kiavben"/></g>`,
		"fallback": "nodo:flashcards-plus",
	});
}

export default Component;
