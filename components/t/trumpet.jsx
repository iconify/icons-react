import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z55a7-b2c.css';
import '../../css/f/fdd2xlbwr.css';
import '../../css/q/qs4xx3flm.css';
import '../../css/t/tk18cub5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wm-k z55a7-b2c"/><path class="fdd2xlbwr wm-k"/><path class="qs4xx3flm wm-k"/><path class="tk18cub5x wm-a"/>`,
		"fallback": "withicons-bauhaus:trumpet",
	});
}

export default Component;
