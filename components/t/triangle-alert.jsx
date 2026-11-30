import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/wwxd6pzli.css';
import '../../css/s/s6fa2obmc.css';
import '../../css/a/aqbsbnb7c.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="wwxd6pzli"/><path class="s6fa2obmc"/><path class="aqbsbnb7c"/></g>`,
		"fallback": "kubai-duotone:triangle-alert",
	});
}

export default Component;
