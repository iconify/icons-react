import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vozsb6btj.css';
import '../../css/c/cg8gd485k.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vozsb6btj wm-k"/><path class="cg8gd485k wm-k"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:megaphone-off-duo",
	});
}

export default Component;
