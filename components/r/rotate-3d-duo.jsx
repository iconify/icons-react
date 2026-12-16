import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/evm2dlw0r.css';
import '../../css/m/mrpsvib8v.css';
import '../../css/e/e4v6jpbkb.css';
import '../../css/f/f37recb-y.css';
import '../../css/p/pe_sdnbss.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="evm2dlw0r wm-a"/><path class="mrpsvib8v"/><path class="e4v6jpbkb"/><path class="f37recb-y wm-a"/><path class="pe_sdnbss wm-a"/></g>`,
		"fallback": "withicons:rotate-3d-duo",
	});
}

export default Component;
