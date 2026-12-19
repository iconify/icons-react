import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bl_l48dcr.css';
import '../../css/v/voal0jb6o.css';
import '../../css/w/wgnyidb1c.css';
import '../../css/n/n7ok4hb1h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g clip-rule="evenodd" class="bl_l48dcr"><path class="voal0jb6o"/><path class="wgnyidb1c"/></g><path class="n7ok4hb1h"/></g>`,
		"fallback": "fmicon:apple-duotone",
	});
}

export default Component;
