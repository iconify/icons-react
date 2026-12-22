import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xoc8k9bta.css';
import '../../css/e/e5qmg7tch.css';
import '../../css/s/sk3h7-bhr.css';
import '../../css/h/hbskp4bio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xoc8k9bta"/><path class="e5qmg7tch"/><path class="sk3h7-bhr"/><path class="hbskp4bio"/></g>`,
		"fallback": "kubai-line:sticky-note",
	});
}

export default Component;
