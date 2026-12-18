import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x47gn8i5l.css';
import '../../css/i/ii74xccsj.css';
import '../../css/m/mmj5k0bck.css';
import '../../css/p/p_jk3bb6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x47gn8i5l"/><path class="ii74xccsj"/><path class="mmj5k0bck"/><path class="p_jk3bb6z"/></g>`,
		"fallback": "biskit:flash-speed",
	});
}

export default Component;
