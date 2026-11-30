import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nm_dz4bcl.css';
import '../../css/b/bthvj9bon.css';
import '../../css/j/j2ei2paef.css';
import '../../css/w/w95r68bxu.css';
import '../../css/t/tlsdr7tyi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="nm_dz4bcl"/><path class="bthvj9bon"/><path class="j2ei2paef"/><path class="w95r68bxu"/><path class="tlsdr7tyi"/></g>`,
		"fallback": "kineticons:toy-brick-filled",
	});
}

export default Component;
