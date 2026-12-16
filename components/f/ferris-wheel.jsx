import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/m/m9fibmbfk.css';
import '../../css/f/ffx_1kbdn.css';
import '../../css/o/onq-40wby.css';
import '../../css/u/u6gpuyurm.css';
import '../../css/a/afcsdbbqn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="m9fibmbfk wm-shadow"/><path class="ffx_1kbdn wm-shadow"/><path class="onq-40wby"/><path class="u6gpuyurm"/><path class="afcsdbbqn"/></g>`,
		"fallback": "withicons-brutal:ferris-wheel",
	});
}

export default Component;
