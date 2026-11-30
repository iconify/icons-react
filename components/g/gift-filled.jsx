import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/obw6y4y1y.css';
import '../../css/h/hmg8_lb-m.css';
import '../../css/d/d6rnvobsf.css';
import '../../css/d/d_62o9boh.css';
import '../../css/c/c8ypqbc8z.css';
import '../../css/f/fpzkc4qma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrjYCDd2I" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="obw6y4y1y"/></mask><g mask="url(#SVGrjYCDd2I)"><path class="hmg8_lb-m"/><path class="d6rnvobsf"/><path class="d_62o9boh"/></g><path class="c8ypqbc8z"/><path class="fpzkc4qma"/></g>`,
		"fallback": "kineticons:gift-filled",
	});
}

export default Component;
