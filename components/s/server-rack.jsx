import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sfy_glrvg.css';
import '../../css/j/jgd8ihazp.css';
import '../../css/l/lnmbjebjp.css';
import '../../css/m/m-v7cz7kd.css';
import '../../css/c/cjvzj2bzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="sfy_glrvg"/><path class="jgd8ihazp"/><path class="lnmbjebjp"/><path class="m-v7cz7kd"/><path class="cjvzj2bzv"/></g>`,
		"fallback": "kubai-line:server-rack",
	});
}

export default Component;
