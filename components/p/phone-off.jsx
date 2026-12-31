import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/h/hwktopq6o.css';
import '../../css/k/ksh1of5qt.css';
import '../../css/e/e04ne2y7t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGpUzJQbqn" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="hwktopq6o"/></mask></defs><g mask="url(#SVGpUzJQbqn)"><path class="ksh1of5qt"/></g><path class="e04ne2y7t"/></g>`,
		"fallback": "kubai-line:phone-off",
	});
}

export default Component;
