import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/shp7iitfu.css';
import '../../css/c/czcvg6bzo.css';
import '../../css/t/tndy_h-ij.css';
import '../../css/k/k_az59olz.css';
import '../../css/a/a2yhicmyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="shp7iitfu"/><path class="czcvg6bzo"/><path class="tndy_h-ij"/><path class="k_az59olz"/><path class="a2yhicmyk"/></g>`,
		"fallback": "kubai-line:fullscreen",
	});
}

export default Component;
