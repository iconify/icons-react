import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/u29411bfd.css';
import '../../css/h/h89kpttnv.css';
import '../../css/g/gdfj-7bee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="u29411bfd"/><path class="h89kpttnv"/><path class="gdfj-7bee"/></g>`,
		"fallback": "kubai-line:smartphone-charging",
	});
}

export default Component;
