import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpws5cv_a.css';
import '../../css/v/vzg8zibjh.css';
import '../../css/s/s896ohbhs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="lpws5cv_a"/><path class="vzg8zibjh"/><line x1="12" x2="12" y1="10.25" y2="13"/><path class="s896ohbhs"/></g>`,
		"fallback": "nodo:valve",
	});
}

export default Component;
