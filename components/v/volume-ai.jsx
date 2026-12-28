import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/emylivbjt.css';
import '../../css/g/gdufwsbns.css';
import '../../css/t/tahbovbco.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="emylivbjt"/><path class="gdufwsbns"/><path class="tahbovbco"/><path class="zwhn101zh"/></g>`,
		"fallback": "kubai-line:volume-ai",
	});
}

export default Component;
