import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xw6b58_de.css';
import '../../css/k/k9uuk5biv.css';
import '../../css/e/ezrvpw_vu.css';
import '../../css/d/ddcd0b0ap.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVG50ZsGvpt" clipPathUnits="userSpaceOnUse"><path class="xw6b58_de"/></clipPath></defs><path class="k9uuk5biv"/><g clip-path="url(#SVG50ZsGvpt)"><path class="ezrvpw_vu"/></g><path class="ddcd0b0ap"/></g>`,
		"fallback": "kubai-duotone:file-image",
	});
}

export default Component;
