import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybyu4nbuy.css';
import '../../css/z/z-b9c9wdn.css';
import '../../css/l/lld_7_y9g.css';
import '../../css/n/njz0rkban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ybyu4nbuy"/><path class="z-b9c9wdn"/><path class="lld_7_y9g"/><path class="njz0rkban"/></g>`,
		"fallback": "kubai-line:chart-network",
	});
}

export default Component;
