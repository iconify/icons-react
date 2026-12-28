import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/twawg9m-b.css';
import '../../css/o/oz38vvbbx.css';
import '../../css/t/tpc4ort0u.css';
import '../../css/f/fkpkssb1f.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGcboFmcPY" clipPathUnits="userSpaceOnUse"><path class="twawg9m-b"/></clipPath></defs><path class="oz38vvbbx"/><g clip-path="url(#SVGcboFmcPY)"><path class="tpc4ort0u"/></g><path class="fkpkssb1f"/></g>`,
		"fallback": "kubai-duotone:megaphone",
	});
}

export default Component;
