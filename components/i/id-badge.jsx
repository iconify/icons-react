import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywfa-8bzf.css';
import '../../css/s/sco0zna2m.css';
import '../../css/q/qez2r2b7z.css';
import '../../css/u/um4zzibyv.css';
import '../../css/k/kgs5uybol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="ywfa-8bzf"/><path class="sco0zna2m"/><path class="qez2r2b7z"/><path class="um4zzibyv"/><path class="kgs5uybol"/></g>`,
		"fallback": "kubai-line:id-badge",
	});
}

export default Component;
