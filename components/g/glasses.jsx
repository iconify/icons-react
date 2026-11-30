import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/dhx0i-9-a.css';
import '../../css/y/ycv99w3yu.css';
import '../../css/z/z8yq-0kan.css';
import '../../css/m/ml_ms7bob.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGAgycGejs" clipPathUnits="userSpaceOnUse"><path class="dhx0i-9-a"/></clipPath></defs><path class="ycv99w3yu"/><g clip-path="url(#SVGAgycGejs)"><path class="z8yq-0kan"/></g><path class="ml_ms7bob"/></g>`,
		"fallback": "kubai-duotone:glasses",
	});
}

export default Component;
