import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/x/xijg1lbtm.css';
import '../../css/k/kc6e47oni.css';
import '../../css/c/c0o9440dv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGk563F9Kq" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="xijg1lbtm"/></mask></defs><g mask="url(#SVGk563F9Kq)"><path class="kc6e47oni"/></g><path class="c0o9440dv"/></g>`,
		"fallback": "kubai-line:mortar-pestle",
	});
}

export default Component;
