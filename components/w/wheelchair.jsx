import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/i/i0bbp16rh.css';
import '../../css/q/qrderrbqh.css';
import '../../css/d/d22sx_bxo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG2MkMScLz" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="i0bbp16rh"/></mask></defs><g mask="url(#SVG2MkMScLz)"><path class="qrderrbqh"/></g><path class="d22sx_bxo"/></g>`,
		"fallback": "kubai-line:wheelchair",
	});
}

export default Component;
