import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x-dlt7blj.css';
import '../../css/l/l22ehjm4a.css';
import '../../css/r/r6jo6hb4o.css';
import '../../css/t/t7wypobfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="x-dlt7blj"/><path class="l22ehjm4a"/><path class="r6jo6hb4o"/><path class="t7wypobfx"/></g>`,
		"fallback": "kubai-line:smoke-detector",
	});
}

export default Component;
