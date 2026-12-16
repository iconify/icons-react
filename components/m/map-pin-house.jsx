import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/u/ue_aoenfo.css';
import '../../css/m/mxwiu7bad.css';
import '../../css/a/ajezzccim.css';
import '../../css/z/ze1i_q9ni.css';
import '../../css/x/xcj3l2bjr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ue_aoenfo wm-shadow"/><path class="mxwiu7bad wm-shadow"/><path class="ajezzccim"/><path class="ze1i_q9ni"/><path class="xcj3l2bjr"/></g>`,
		"fallback": "withicons-brutal:map-pin-house",
	});
}

export default Component;
