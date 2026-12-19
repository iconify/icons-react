import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gsmpurb7f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v0kzfyewf.css';
import '../../css/x/xmc5dccxv.css';
import '../../css/p/p7_tnxbua.css';
import '../../css/u/urc4w_z4t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gsmpurb7f secondary"/><g class="dt0cm9dhy primary"><path class="v0kzfyewf"/><path class="xmc5dccxv"/><path class="p7_tnxbua"/><path class="urc4w_z4t"/></g>`,
		"fallback": "iconaut:circuit-junction-duo",
	});
}

export default Component;
