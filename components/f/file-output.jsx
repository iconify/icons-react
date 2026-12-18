import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/r/rieisbc9a.css';
import '../../css/e/er8g2sx5g.css';
import '../../css/v/vlz--rcef.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGfvq9zeob" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="rieisbc9a"/></mask></defs><g mask="url(#SVGfvq9zeob)"><path class="er8g2sx5g"/></g><path class="vlz--rcef"/></g>`,
		"fallback": "kubai-line:file-output",
	});
}

export default Component;
