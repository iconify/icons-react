import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/l/l5nyfdcvr.css';
import '../../css/b/b2ugsvb3t.css';
import '../../css/n/nko9k8jea.css';
import '../../css/a/afj981kwb.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVG8jO4NbNS" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="l5nyfdcvr"/></mask></defs><g mask="url(#SVG8jO4NbNS)"><path class="b2ugsvb3t"/></g><path class="nko9k8jea"/><path class="afj981kwb"/></g>`,
		"fallback": "kubai-duotone:vr-headset",
	});
}

export default Component;
