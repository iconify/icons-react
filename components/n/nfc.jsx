import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xs58eccax.css';
import '../../css/r/r7z9d9bul.css';
import '../../css/p/p9ttufbqf.css';
import '../../css/o/o2wtzobeo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="xs58eccax"/><path class="r7z9d9bul"/><path class="p9ttufbqf"/><path class="o2wtzobeo"/></g>`,
		"fallback": "kubai-line:nfc",
	});
}

export default Component;
