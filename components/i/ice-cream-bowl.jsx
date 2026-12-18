import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/f/fhg8xp9zj.css';
import '../../css/j/jp-8gb5-c.css';
import '../../css/d/d813prbds.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGTdCBmcUh" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="fhg8xp9zj"/></mask></defs><g mask="url(#SVGTdCBmcUh)"><path class="jp-8gb5-c"/></g><path class="d813prbds"/></g>`,
		"fallback": "kubai-line:ice-cream-bowl",
	});
}

export default Component;
