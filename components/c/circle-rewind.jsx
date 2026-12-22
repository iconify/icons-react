import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/t/tga9lkb8g.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/b/bu5cepnye.css';
import '../../css/k/k6_t3mb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGhamuaeXD" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path transform="matrix(.5 0 0 .5 6 6)" class="tga9lkb8g"/></mask></defs><g mask="url(#SVGhamuaeXD)"><path class="fxyn1lntg"/></g><g mask="url(#SVGhamuaeXD)"><path transform="matrix(.5 0 0 .5 6 6)" class="bu5cepnye"/></g><path transform="matrix(.5 0 0 .5 6 6)" class="k6_t3mb4o"/></g>`,
		"fallback": "kubai-line:circle-rewind",
	});
}

export default Component;
