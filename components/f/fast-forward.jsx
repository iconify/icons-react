import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/a/aylxb9zpy.css';
import '../../css/g/gn9ecccaz.css';
import '../../css/f/f4px-ubtr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGEvpomejK" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="aylxb9zpy"/></mask></defs><g mask="url(#SVGEvpomejK)"><path class="gn9ecccaz"/></g><path class="f4px-ubtr"/></g>`,
		"fallback": "kubai-line:fast-forward",
	});
}

export default Component;
