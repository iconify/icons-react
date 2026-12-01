import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uwpc7-wdf.css';
import '../../css/m/mwri_-bkt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="uwpc7-wdf"/><circle class="mwri_-bkt"/></g>`,
		"fallback": "lucide:person-arms-spread",
	});
}

export default Component;
